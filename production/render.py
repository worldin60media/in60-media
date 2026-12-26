#!/usr/bin/env python3
"""IN 60 template renderer. Requires Python 3, Pillow, FFmpeg + FFprobe.
Inputs: JSON manifest plus local brand assets and optional narration/illustrations.
No network, API keys, or paid generation calls.
"""
import argparse, json, math, re, subprocess, tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

W,H,FPS=720,1280,24
COLORS={'World':'#D4AF37','Money':'#E5BC54','Health':'#34D399','History':'#C78E50','Tech':'#60A5FA','Africa':'#F59A42','Science':'#A78BFA','Mind':'#F472B6'}
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
BOLD='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def call(args):
    subprocess.run(['ffmpeg','-nostdin','-hide_banner','-loglevel','error','-y',*map(str,args)],check=True)
def probe(p):
    return json.loads(subprocess.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(p)]))
def seconds(p): return float(probe(p)['format']['duration'])
def font(sz,bold=False): return ImageFont.truetype(BOLD if bold else FONT,sz)
def wrapped(draw,text,f,maxw):
    lines=[]; line=''
    for word in text.split():
        new=(line+' '+word).strip()
        if draw.textlength(new,font=f)>maxw:
            if not line: raise ValueError('Word too wide: '+word)
            lines.append(line); line=word
        else: line=new
    if line: lines.append(line)
    return lines
def textblock(d,text,xy,maxw,maxh,start,bold,fill):
    for size in range(start,17,-1):
        f=font(size,bold); lines=wrapped(d,text,f,maxw); step=int(size*1.18)
        if len(lines)*step<=maxh:
            for i,line in enumerate(lines): d.text((xy[0],xy[1]+i*step),line,font=f,fill=fill)
            return
    raise ValueError('Cannot fit text: '+text)
def make_card(scene,manifest,logo,out,index,total,base):
    accent=COLORS[manifest['series']]
    im=Image.new('RGB',(W,H),'#101318');d=ImageDraw.Draw(im)
    for y in range(H):
        d.line((0,y,W,y),fill=(12+int(y/H*9),15+int(y/H*9),21+int(y/H*10)))
    d.rounded_rectangle((48,50,672,130),radius=20,fill='#1B2028')
    d.text((68,75),manifest['series'].upper()+' IN 60',font=font(27,True),fill=accent)
    mark=Image.open(logo).convert('RGBA');mark.thumbnail((80,66));im.paste(mark,(650-mark.width,58),mark)
    d.text((60,155),manifest.get('date',''),font=font(22),fill='#CCD1D6')
    d.rounded_rectangle((48,200,672,650),radius=28,fill='#1A202A',outline=accent,width=2)
    if scene.get('visual'):
        src=Image.open(base/scene['visual']).convert('RGB');src=ImageOps.fit(src,(612,438))
        im.paste(src,(54,206));d=ImageDraw.Draw(im)
    else:
        cx,cy=360,425
        for r in [85,130,175,210]:
            d.ellipse((cx-r,cy-r,cx+r,cy+r),outline='#33404B',width=2)
        d.arc((cx-177,cy-177,cx+177,cy+177),start=210+index*35,end=320+index*35,fill=accent,width=9)
        d.ellipse((cx-68,cy-68,cx+68,cy+68),fill='#252D37',outline=accent,width=3)
        short=scene.get('visual_label',manifest['series'].upper())
        textblock(d,short,(90,395),540,100,52,True,'#FFFFFF')
    d.rectangle((60,676,123,683),fill=accent)
    textblock(d,scene['headline'],(60,710),600,206,52,True,'#FFFFFF')
    textblock(d,scene['caption'],(60,935),600,180,32,False,'#E0E4E9')
    # Caption disclosure, progress indicators within mobile-safe area.
    d.text((60,1146),'AI-assisted illustration / narration',font=font(18),fill='#B6BFC9')
    for i in range(total):
        x=60+i*(600/total); d.rounded_rectangle((x,1190,x+600/total-8,1197),radius=4,fill=accent if i<=index else '#323B45')
    im.save(out)
def normalize_audio(src,out):
    call(['-i',src,'-af','loudnorm=I=-16:TP=-1.5:LRA=7','-ar','48000','-ac','2','-c:a','pcm_s16le',out])
def render(manifest_path,logo,intro,out,allow_local_tts):
    m=json.loads(manifest_path.read_text());base=manifest_path.parent
    if m['series'] not in COLORS or not 3<=len(m['scenes'])<=6:
        raise ValueError('Unknown series or invalid scene count (3–6)')
    if not m.get('sources') or any(not str(s).startswith('https://') for s in m['sources']):
        raise ValueError('Require verified https source links in manifest')
    if m['series']=='World' and not intro: raise ValueError('World videos require original intro')
    for x in [logo,*([intro] if intro else [])]:
        if not x.is_file(): raise ValueError('Required brand asset missing: '+str(x))
    out.parent.mkdir(parents=True,exist_ok=True)
    if out.exists(): raise FileExistsError(out)
    with tempfile.TemporaryDirectory(prefix='in60-',dir=out.parent.resolve()) as tmp:
        p=Path(tmp); clips=[]; duration=0
        if intro:
            v=p/'intro.mp4'
            call(['-i',intro,'-vf',f'scale={W}:{H}:force_original_aspect_ratio=decrease,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2,fps={FPS},setsar=1','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-c:a','aac','-ar','48000','-ac','2','-b:a','128k',v])
            if not any(s['codec_type']=='audio' for s in probe(v)['streams']): raise ValueError('Intro has no original audio')
            clips.append(v); duration+=seconds(v)
        for i,s in enumerate(m['scenes']):
            image=p/f'scene{i}.png';make_card(s,m,logo,image,i,len(m['scenes']),base)
            raw=p/f'raw{i}.wav';audio=p/f'audio{i}.wav'
            if s.get('audio'):
                normalize_audio(base/s['audio'],audio)
            else:
                if not allow_local_tts: raise ValueError('Narration audio missing; explicit --allow-local-tts required')
                # Use a file instead of passing untrusted narrative through filter syntax.
                text=p/f'script{i}.txt';text.write_text(s['narration'])
                call(['-f','lavfi','-i',f'flite=textfile={text}:voice=slt',raw])
                normalize_audio(raw,audio)
            dur=seconds(audio)+.35;duration+=dur
            frames=math.ceil(dur*FPS);v=p/f'scene{i}.mp4'
            # Gentle animated pan/zoom, keeping title and watermark in safe margins.
            vf=f"scale=1440:2560,zoompan=z='1+0.018*on/{max(1,frames)}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={frames}:s={W}x{H}:fps={FPS},setsar=1"
            if s.get('visual_video'):
                motion=base/s['visual_video']
                if not motion.is_file(): raise ValueError('Missing animated visual: '+str(motion))
                # Keep the logo and text stable while the topic-specific illustration moves.
                graph=f'[1:v]scale=612:438,fps={FPS},setsar=1[visual];[0:v][visual]overlay=54:206:shortest=1,fade=t=in:d=0.18,format=yuv420p[video]'
                call(['-loop','1','-i',image,'-stream_loop','-1','-i',motion,'-i',audio,'-filter_complex',graph,'-map','[video]','-map','2:a','-af','apad','-t',f'{dur:.3f}','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-c:a','aac','-ar','48000','-ac','2','-b:a','128k',v])
            else:
                call(['-loop','1','-i',image,'-i',audio,'-vf',vf,'-af','apad','-t',f'{dur:.3f}','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-c:a','aac','-ar','48000','-ac','2','-b:a','128k',v])
            clips.append(v)
            if i==0: Image.open(image).save(p/'thumbnail.webp','WEBP',quality=85)
        if not 45<=duration<=60: raise ValueError(f'Estimated {duration:.1f} seconds, revise narration to fit 45–60 seconds')
        concat=p/'clips.txt';concat.write_text(''.join(f"file '{c}'\n" for c in clips))
        final=p/'final.mp4';call(['-f','concat','-safe','0','-i',concat,'-c','copy','-movflags','+faststart',final])
        info=probe(final);vs=next(s for s in info['streams'] if s['codec_type']=='video');a=next(s for s in info['streams'] if s['codec_type']=='audio')
        duration=float(info['format']['duration'])
        if not (45<=duration<=60 and vs['width']==W and vs['height']==H and vs['codec_name']=='h264' and a['codec_name']=='aac' and a['channels']==2): raise ValueError(f'Final format validation failed: duration={duration:.3f}, video={vs["codec_name"]} {vs["width"]}x{vs["height"]}, audio={a["codec_name"]} channels={a["channels"]}')
        log=subprocess.run(['ffmpeg','-v','info','-i',str(final),'-vn','-af','volumedetect','-f','null','-'],capture_output=True,text=True,check=True).stderr
        mean=re.search(r'mean_volume: ([-\d.]+) dB',log)
        if not mean or float(mean.group(1)) < -35: raise ValueError('Audio is absent or too quiet')
        # Decode the complete final file to detect corruption.
        call(['-i',final,'-f','null','-'])
        final.replace(out)
        (p/'thumbnail.webp').replace(out.with_suffix('.webp'))
        receipt={'duration':duration,'width':W,'height':H,'audio_channels':2,'mean_volume_db':float(mean.group(1)),'voice':'local synthetic fallback' if any(not s.get('audio') for s in m['scenes']) else 'supplied narration','title':m.get('title'),'sources':m['sources']}
        out.with_suffix('.qa.json').write_text(json.dumps(receipt,indent=2))
        print(json.dumps(receipt))
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('manifest',type=Path);p.add_argument('--logo',type=Path,required=True);p.add_argument('--intro',type=Path);p.add_argument('--output',type=Path,required=True);p.add_argument('--allow-local-tts',action='store_true');a=p.parse_args();render(a.manifest,a.logo,a.intro,a.output,a.allow_local_tts)
