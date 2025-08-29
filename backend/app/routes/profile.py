from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from .. import db
from ..models import User, Playlist

bp = Blueprint('profile', __name__)

@bp.route('/<int:user_id>')
def get_profile(user_id):
    u = User.query.get_or_404(user_id)
    playlists = [{'id':p.id,'title':p.title,'is_public':p.is_public} for p in u.playlists]
    return jsonify({'ok':True,'profile':u.to_public(),'playlists':playlists})

@bp.route('/update', methods=['PUT'])
@jwt_required()
def update_profile():
    uid = get_jwt_identity()
    u = User.query.get_or_404(uid)
    data = request.json or {}
    u.bio = data.get('bio', u.bio)
    u.avatar = data.get('avatar', u.avatar) # in prod: handle upload & storage
    db.session.commit()
    return jsonify({'ok':True,'profile':u.to_public()})
