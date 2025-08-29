from flask import Blueprint, request, jsonify
from .. import db, bcrypt
from ..models import User
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from datetime import timedelta

bp = Blueprint('auth', __name__)

@bp.route('/register', methods=['POST'])
def register():
    data = request.json or {}
    for k in ('username','email','password'):
        if not data.get(k): return jsonify({'ok':False,'error':f'{k} required'}),400
    if User.query.filter((User.username==data['username'])|(User.email==data['email'])).first():
        return jsonify({'ok':False,'error':'user exists'}),400
    pw = bcrypt.generate_password_hash(data['password']).decode()
    u = User(username=data['username'], email=data['email'], password_hash=pw)
    db.session.add(u); db.session.commit()
    token = create_access_token(identity=u.id, expires_delta=timedelta(days=7))
    return jsonify({'ok':True,'token':token,'user':u.to_public()})

@bp.route('/login', methods=['POST'])
def login():
    data = request.json or {}
    if not data.get('username') or not data.get('password'):
        return jsonify({'ok':False,'error':'username & password required'}),400
    u = User.query.filter((User.username==data['username'])|(User.email==data['username'])).first()
    if not u or not bcrypt.check_password_hash(u.password_hash, data['password']):
        return jsonify({'ok':False,'error':'invalid credentials'}),401
    token = create_access_token(identity=u.id, expires_delta=timedelta(days=7))
    return jsonify({'ok':True,'token':token,'user':u.to_public()})

@bp.route('/me')
@jwt_required()
def me():
    u = User.query.get(get_jwt_identity())
    return jsonify({'ok':True,'user':u.to_public()})
