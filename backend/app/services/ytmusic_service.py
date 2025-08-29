from ytmusicapi import YTMusic

_yt = None
def ytm():
    global _yt
    if _yt is None:
        _yt = YTMusic()
    return _yt

def search_tracks(q, limit=25):
    y = ytm()
    res = y.search(q, limit=limit)
    normalized = []
    for r in res:
        vid = r.get('videoId') or r.get('browseId')
        if not vid: continue
        normalized.append({
            'id': vid,
            'title': r.get('title'),
            'artist': r.get('artists', [{}])[0].get('name') if r.get('artists') else r.get('author'),
            'album': (r.get('album') or {}).get('name') if r.get('album') else None,
            'thumbnails': r.get('thumbnails', [])
        })
    return normalized

def track_detail(track_id):
    y = ytm()
    info = y.get_song(track_id)
    d = {
        'id': track_id,
        'title': info.get('videoDetails',{}).get('title'),
        'artists': info.get('videoDetails',{}).get('author'),
        'thumbnails': info.get('videoDetails',{}).get('thumbnail', {}).get('thumbnails', []),
        'description': (info.get('microformat',{}).get('microformatDataRenderer',{}) or {}).get('description'),
        'publishDate': (info.get('microformat',{}).get('microformatDataRenderer',{}) or {}).get('publishDate'),
        'viewCount': info.get('videoDetails',{}).get('viewCount')
    }
    return d

def trending(country='US'):
    y = ytm()
    charts = []
    try:
        charts = y.get_charts(country=country)
    except Exception:
        charts = []
    return charts or {}

def similar(track_id):
    # Fallback strategy: use the title/artist to search related items
    info = track_detail(track_id)
    query = (info.get('title') or '') + ' ' + (info.get('artists') or '')
    return search_tracks(query, limit=10)
