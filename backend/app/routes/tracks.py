from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required
from ..services.ytmusic_service import search_tracks, track_detail, trending, similar
from ..services.stream_service import proxy_stream
from .. import db
from ..models import Comment
from ..utils.pagination import paginate
from flask import current_app as app

bp = Blueprint('tracks', __name__)

@bp.route('/search')
def search():
    q = request.args.get('q','')
    if not q: return jsonify({'ok':True,'tracks':[]})
    try:
        return jsonify({'ok':True,'tracks':search_tracks(q, limit=25)})
    except Exception as e:
        app.logger.exception('search error')
        return jsonify({'ok':False,'error':str(e)}),500

@bp.route('/track/<track_id>')
def detail(track_id):
    try:
        return jsonify({'ok':True,'track':track_detail(track_id),'similar':similar(track_id)})
    except Exception as e:
        app.logger.exception('detail error')
        return jsonify({'ok':False,'error':str(e)}),500

@bp.route('/trending')
def charts():
    region = request.args.get('region', app.config.get('REGION','US'))
    try:
        return jsonify({'ok':True,'trending':trending(region)})
    except Exception as e:
        app.logger.exception('trending error')
        return jsonify({'ok':False,'error':str(e)}),500

@bp.route('/track/stream/<track_id>')
def stream(track_id):
    try:
        resp = proxy_stream(track_id)
        if not resp: return jsonify({'ok':False,'error':'could not resolve stream'}),500
        return resp
    except Exception as e:
        app.logger.exception('stream error')
        return jsonify({'ok':False,'error':str(e)}),500

# Comments
@bp.route('/track/<track_id>/comments', methods=['GET','POST'])
@jwt_required(optional=True)
def comments(track_id):
    if request.method == 'GET':
        page = int(request.args.get('page',1))
        per_page = int(request.args.get('per_page',20))
        q = Comment.query.filter_by(track_id=track_id).order_by(Comment.created_at.desc())
        items, total = paginate(q, page, per_page)
        return jsonify({'ok':True,'total':total,'comments':[{'id':c.id,'user_id':c.user_id,'text':c.text,'created_at':c.created_at.isoformat()} for c in items]})
    # POST
    from flask_jwt_extended import get_jwt_identity
    uid = get_jwt_identity()
    if not uid: return jsonify({'ok':False,'error':'login required'}),401
    data = request.json or {}
    txt = (data.get('text') or '').strip()
    if not txt: return jsonify({'ok':False,'error':'text required'}),400
    c = Comment(user_id=uid, track_id=track_id, text=txt)
    db.session.add(c); db.session.commit()
    return jsonify({'ok':True,'comment':{'id':c.id,'text':c.text,'created_at':c.created_at.isoformat()}})
