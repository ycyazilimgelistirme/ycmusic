import yt_dlp, requests
from flask import Response, stream_with_context

def resolve_stream_url(video_id):
    ydl_opts = {
        'format': 'bestaudio/best',
        'quiet': True,
        'skip_download': True,
        'noplaylist': True,
        'extract_flat': False,
    }
    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(f"https://music.youtube.com/watch?v={video_id}", download=False)
        url = info.get('url')
        if not url and info.get('formats'):
            for f in info['formats']:
                if f.get('acodec') and f.get('acodec') != 'none':
                    url = f.get('url'); break
        return url

def proxy_stream(video_id):
    url = resolve_stream_url(video_id)
    if not url:
        return None
    def generate():
        with requests.get(url, stream=True, timeout=30) as r:
            r.raise_for_status()
            for chunk in r.iter_content(chunk_size=8192):
                if chunk:
                    yield chunk
    return Response(stream_with_context(generate()), headers={'Content-Type': 'audio/mpeg'})
