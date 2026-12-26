# IN 60 production recovery

Use the selected cloud execution environment; the owner's personal computer is not required.
If it is starting, wait for it, then execute the renderer rather than ending with a script or topic.
Run `python3 production/render.py --help` and confirm FFmpeg, FFprobe, Pillow and fonts.
Use the original saved series logo. World also requires the original vertical intro.

## Render

Prepare a 3–6 scene source-verified manifest. Each scene has headline, caption,
narration, and optional relative `visual`, `visual_video`, and `audio` paths.
`visual_video` is an animated illustration, diagram or licensed clip. The renderer
composites it in the visual panel and keeps captions and watermark stable.
Use supplied narration whenever affordable. Split a whole-script voice track at
verified sentence/paragraph pauses, and record those boundaries in the manifest.
Do not fabricate word timings. Do not add music without verified rights.

Run the actual renderer, validate the output, inspect all scenes, and save MP4,
thumbnail, manifest and technical receipt in the saved files. Production succeeds
only when those actual artifacts exist. A scheduled run marked completed does not
establish that the video is finished.

## Repository transport

Use a fresh checkout of main. If Git reports a certificate-chain error in the
managed cloud environment, use `git -c http.sslCAInfo="$SSL_CERT_FILE" ...` when
that existing certificate bundle is available. Never disable TLS verification.
Use the GitHub connector's create_blob/create_tree/create_commit/update_ref if
authenticated Git push is unavailable. Compare every blob SHA and fast-forward
only from the freshly observed main head. Never force-push.

## Website and social distribution

Read the actual current app.js catalog and compare stable IDs before publishing.
Inspect the known public website directly; absence from search results is not a
deployment failure. Add verified MP4, thumbnail, poster and source manifest as
one atomic batch, then verify deployment and live asset availability.
Whenever app.js changes, update the script's version query in index.html in the
same commit so returning browsers load the new catalog. After deployment, open
the live page, check its episode count and newest entry, and play a new video.

Before social distribution, read Upload-Post list_users, get_history and pending
jobs. A previous scheduled report can be stale: successful platform receipts are
the evidence. Match by episode date, title, content, file size and platform ID;
never repost a successful episode to that same platform. Retry only a failed
platform, and respect rate limits rather than submitting the archive repeatedly.
Report website, TikTok and YouTube results separately, with actual share URLs.
