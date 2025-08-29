from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from .. import db
from ..models import Playlist

bp = Blueprint('playlist', __name__)

@bp.route('', methods=['GET'])
@jwt_required()
def list_my_playlists():
    uid = get_jwt_identity()
    pls = Playlist.query.filter_by(owner_id=uid).order_by(Playlist.updated_at.desc()).all()
    return jsonify({'ok':True, 'playlists':[{'id':p.id,'title':p.title,'is_public':p.is_public,'items':p.items} for p in pls]})

@bp.route('', methods=['POST'])
@jwt_required()
def create_playlist():
    uid = get_jwt_identity()
    data = request.json or {}
    p = Playlist(title=data.get('title','New Playlist'), owner_id=uid, items=data.get('items',[]), is_public=data.get('is_public',True))
    db.session.add(p); db.session.commit()
    return jsonify({'ok':True,'playlist':{'id':p.id,'title':p.title}})

@bp.route('/<int:pid>', methods=['GET'])
def get_public_playlist(pid):
    p = Playlist.query.get_or_404(pid)
    if not p.is_public:
        return jsonify({'ok':False,'error':'playlist is private'}),403
    return jsonify({'ok':True,'playlist':{'id':p.id,'title':p.title,'items':p.items,'owner_id':p.owner_id}})

@bp.route('/<int:pid>', methods=['PUT','DELETE'])
@jwt_required()
def modify_playlist(pid):
    uid = get_jwt_identity()
    p = Playlist.query.get_or_404(pid)
    if p.owner_id != uid: return jsonify({'ok':False,'error':'not allowed'}),403
    if request.method == 'DELETE':
        db.session.delete(p); db.session.commit()
        return jsonify({'ok':True})
    data = request.json or {}
    p.title = data.get('title', p.title)
    p.items = data.get('items', p.items)
    p.is_public = data.get('is_public', p.is_public)
    db.session.commit()
    return jsonify({'ok':True,'playlist':{'id':p.id,'title':p.title,'items':p.items}})
