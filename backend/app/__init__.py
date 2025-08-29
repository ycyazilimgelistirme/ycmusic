import os, logging
from flask import Flask, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from .config import Config

db = SQLAlchemy()
bcrypt = Bcrypt()
jwt = JWTManager()

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config())

    # Extensions
    db.init_app(app)
    bcrypt.init_app(app)
    jwt.init_app(app)
    CORS(app, resources={r"/api/*": {"origins": app.config.get('ALLOWED_ORIGINS', '*')}})

    # Logging
    logging.basicConfig(level=getattr(logging, app.config.get('LOG_LEVEL','INFO')))

    # Blueprints
    from .routes.auth import bp as auth_bp
    from .routes.profile import bp as profile_bp
    from .routes.playlist import bp as playlist_bp
    from .routes.favorites import bp as favorites_bp
    from .routes.tracks import bp as tracks_bp
    from .routes.social import bp as social_bp
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(profile_bp, url_prefix='/api/profile')
    app.register_blueprint(playlist_bp, url_prefix='/api/playlist')
    app.register_blueprint(favorites_bp, url_prefix='/api/favorites')
    app.register_blueprint(tracks_bp, url_prefix='/api')
    app.register_blueprint(social_bp, url_prefix='/api/social')

    # Error handlers
    @app.errorhandler(Exception)
    def handle_exc(e):
        app.logger.exception("Unhandled error:")
        return jsonify({'ok': False, 'error': str(e)}), 500

    # DB init route (dev only)
    @app.cli.command('init-db')
    def init_db():
        with app.app_context():
            db.create_all()
            print("DB initialized")

    return app
