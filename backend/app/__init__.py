import os
from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from app.models.models import db

def create_app():
    app = Flask(__name__)
    CORS(app)

    app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'infosys_instep_secret_2025')
    app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'jwt_rbac_super_secret_key')
    app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL', 'sqlite:///upskill.db')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    db.init_app(app)
    JWTManager(app)

    from app.routes.courses import course_bp
    from app.routes.auth import auth_bp
    from app.routes.analytics import analytics_bp

    app.register_blueprint(course_bp)
    app.register_blueprint(auth_bp)
    app.register_blueprint(analytics_bp)

    with app.app_context():
        db.create_all()

    return app
