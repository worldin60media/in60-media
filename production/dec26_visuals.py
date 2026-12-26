#!/usr/bin/env python3
"""Original explanatory animations for the December 26 episodes; no external media."""
import math, subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W,H,FPS=612,438,24
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
def label(d,s,x,y,size=22,fill='white'):
    d.text((x,y),s,font=ImageFont.truetype(FONT,size),fill=fill)
def moon(im,cx,cy,r,alpha):
    y,x=np.mgrid[-r:r,-r:r]/r
    disk=x*x+y*y<=1;z=np.sqrt(np.maximum(0,1-x*x-y*y))
    light=np.maximum(0,x*math.sin(alpha)+z*math.cos(alpha))
    texture=0.91+0.05*np.sin(x*31)*np.cos(y*27)
    v=(18+215*light*texture).clip(0,255).astype('uint8')
    a=np.zeros((2*r,2*r,4),dtype='uint8')
    a[:,:,:3]=v[:,:,None];a[:,:,3]=disk*255
    m=Image.fromarray(a);im.paste(m,(int(cx-r),int(cy-r)),m)
def frame(kind,i,t):
    im=Image.new('RGB',(W,H),'#101725');d=ImageDraw.Draw(im)
    for k in range(45):
        x=(k*137)%W;y=(k*89)%H
        d.ellipse((x,y,x+1,y+1),fill='#63718a')
    accent='#A78BFA' if kind=='science' else '#D4AF37'
    if kind=='science':
        if i==0:
            moon(im,306,209,145,math.pi*2*t/12)
            label(d,'SAME MOON. CHANGING VIEW.',102,383,23,accent)
        elif i==1:
            d.ellipse((20,143,116,239),fill='#F1BC55')
            for y in (165,200,235):
                end=220+20*math.sin(t*1.6)
                d.line((125,y,end,y),fill='#F1BC55',width=3)
                d.polygon([(end,y),(end-10,y-5),(end-10,y+5)],fill='#F1BC55')
            moon(im,404,200,118,-math.pi/2)
            label(d,'SUNLIGHT',25,275,24,'#F1BC55')
            label(d,'Half is illuminated',300,348,24,accent)
            label(d,'Diagram: not to scale',186,402,17,'#ADB8CB')
        elif i==2:
            for j in range(8):
                x=85+(j%4)*147;y=130+(j//4)*150
                moon(im,x,y,49,2*math.pi*j/8+math.pi)
                if j==int(t/1.1)%8:
                    d.ellipse((x-59,y-59,x+59,y+59),outline=accent,width=3)
            label(d,'ONE CYCLE: ABOUT 29.5 DAYS',88,380,24,accent)
            label(d,'Illustrative sequence',207,19,18,'#ADB8CB')
        else:
            label(d,'PHASES',50,35,26,accent)
            label(d,'Different views of sunlight',50,72,21)
            moon(im,450,100,55,1+0.7*math.sin(t))
            d.line((35,190,575,190),fill='#49566c',width=2)
            label(d,'LUNAR ECLIPSE',50,214,26,accent)
            label(d,"Earth's shadow reaches the Moon",50,253,21)
            d.ellipse((35,323,85,373),fill='#F1BC55')
            d.ellipse((190,320,246,376),fill='#5D99CA')
            d.polygon([(246,322),(550,337),(550,359),(246,374)],fill='#242332')
            d.ellipse((447,325,493,371),fill='#793d39',outline='#b16a54',width=2)
            label(d,'Simplified diagram; not to scale',115,405,17,'#ADB8CB')
    else:
        if i==0:
            label(d,'GAZA',48,30,32,accent)
            for j in range(8):
                x=35+j*72;h=65+(j*39)%100
                d.rectangle((x,330-h,x+53,330),fill='#283d52',outline='#4b657b')
                for yy in range(340-h,318,25):d.rectangle((x+10,yy,x+18,yy+9),fill='#b5c5d1')
            d.rounded_rectangle((68,100,530,185),radius=12,fill='#1D2B3A',outline=accent,width=2)
            label(d,'8 reported killed',119,118,33)
            label(d,'Palestinian civil defence',117,163,18,'#BDC9D6')
            d.line((40,352,570,352),fill=accent,width=3)
            label(d,'Claims attributed; identities unverified',55,379,21)
        elif i==1:
            label(d,'BAUCHI, NIGERIA',40,27,30,accent)
            d.rectangle((90,110,520,330),outline='#798497',width=3)
            for j in range(22):
                x=118+(j%8)*51;y=157+(j//8)*60+3*math.sin(t+j)
                d.ellipse((x-8,y-8,x+8,y+8),fill='#A7B5C7')
                d.rounded_rectangle((x-12,y+12,x+12,y+37),radius=7,fill='#647B96')
            label(d,'At least 20 reported killed',71,347,28)
            label(d,'Source: Bauchi state governor / Reuters',48,396,19,accent)
        elif i==2:
            label(d,'INDIAN-ADMINISTERED KASHMIR',25,25,25,accent)
            for x,y in [(145,95),(350,85),(500,135)]:
                d.polygon([(x-150,340),(x,y),(x+140,340)],fill='#3a526d')
                d.polygon([(x-45,y+78),(x,y),(x+40,y+70)],fill='#d7e6f2')
            for j in range(55):
                x=(j*101)%W;y=(j*47+int(t*35))%300+60
                d.ellipse((x,y,x+3,y+3),fill='#DAE6F2')
            label(d,'Deadly avalanche and boulder fall',42,350,26)
            label(d,'Heavy snow disrupts flights',118,393,22,accent)
        else:
            label(d,'MYANMAR / CHINA',47,29,31,accent)
            for x,s in [(120,'MYANMAR'),(480,'CHINA')]:
                d.ellipse((x-67,140,x+67,274),outline=accent,width=3)
                label(d,s,x-53,195,19)
            d.line((190,205,407,205),fill=accent,width=3)
            px=195+(t%5)/5*200
            d.polygon([(px,195),(px+18,205),(px,215)],fill='white')
            label(d,'Planned visit: December 27-29',59,326,28)
            label(d,'Ahead of a planned peace conference',55,381,22)
        label(d,'EDITORIAL ILLUSTRATION',182,76,16,'#9EADBF')
    return im
def main():
    kind=sys.argv[1];dest=Path(sys.argv[2]);dest.mkdir(parents=True,exist_ok=True)
    for i in range(4):
        frame(kind,i,0.4).save(dest/f'visual{i}.png')
        p=subprocess.Popen(['ffmpeg','-nostdin','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',str(dest/f'visual{i}.mp4')],stdin=subprocess.PIPE)
        for f in range(12*FPS):p.stdin.write(frame(kind,i,f/FPS).tobytes())
        p.stdin.close()
        if p.wait():raise RuntimeError('Animation encoding failed')
if __name__=='__main__':main()
