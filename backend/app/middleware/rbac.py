from functools import wraps
from flask import jsonify
from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity
from app.models.models import User

# Role hierarchy: hr_admin > manager > instructor > participant
ROLE_PERMISSIONS = {
    'hr_admin': ['read', 'edit', 'report', 'admin_edit_suite', 'create_course', 'analytics_org'],
    'manager': ['read', 'report', 'analytics_team'],
    'instructor': ['read', 'edit', 'create_course'],
    'participant': ['read', 'enroll', 'view_insights']
}

def role_required(required_roles):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            verify_jwt_in_request()
            user_id = get_jwt_identity()
            user = User.query.get(user_id)
            if not user or user.role not in required_roles:
                return jsonify({"message": "Access forbidden: insufficient RBAC privileges"}), 403
            return fn(*args, **kwargs)
        return wrapper
    return decorator
