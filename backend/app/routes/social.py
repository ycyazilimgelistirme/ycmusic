from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from .. import db
from ..models import User

bp = Blueprint('social', __name__)

@bp.route('/follow/<int:target_id>', methods=['POST'])
@jwt_required()
def follow(target_id):
    me = User.query.get_or_404(get_jwt_identity())
    target = User.query.get_or_404(target_id)
    if target == me: return jsonify({'ok':False,'error':'cannot follow yourself'}),400
    if not me.followed.filter_by(id=target.id).first():
        me.followed.append(target); db.session.commit()
    return jsonify({'ok':True})

@bp.route('/unfollow/<int:target_id>', methods=['POST'])
@jwt_required()
def unfollow(target_id):
    me = User.query.get_or_404(get_jwt_identity())
    target = User.query.get_or_404(target_id)
    if me.followed.filter_by(id=target.id).first():
        me.followed.remove(target); db.session.commit()
    return jsonify({'ok':True})

@bp.route('/suggested')
@jwt_required()
def suggested():
    me_id = get_jwt_identity()
    users = User.query.filter(User.id != me_id).limit(10).all()
    return jsonify({'ok':True,'users':[u.to_public() for u in users]})
