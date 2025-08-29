from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from .. import db
from ..models import Favorite

bp = Blueprint('favorites', __name__)

@bp.route('', methods=['GET','POST','DELETE'])
@jwt_required()
def favorites_ops():
    uid = get_jwt_identity()
    if request.method == 'GET':
        favs = Favorite.query.filter_by(user_id=uid).all()
        return jsonify({'ok':True,'favorites':[f.track_id for f in favs]})
    data = request.json or {}
    tid = data.get('track_id')
    if not tid: return jsonify({'ok':False,'error':'track_id required'}),400
    if request.method == 'POST':
        f = Favorite(user_id=uid, track_id=tid); db.session.add(f); db.session.commit()
        return jsonify({'ok':True})
    Favorite.query.filter_by(user_id=uid, track_id=tid).delete(); db.session.commit()
    return jsonify({'ok':True})
