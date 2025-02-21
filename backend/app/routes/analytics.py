from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.models import User, Course, Enrollment, db
from app.middleware.rbac import role_required

analytics_bp = Blueprint('analytics', __name__, url_prefix='/api/analytics')

@analytics_bp.route('/manager/team', methods=['GET'])
@role_required(['manager', 'hr_admin'])
def get_team_analytics():
    # Returns team members assigned to manager as per Module 7
    manager_id = get_jwt_identity()
    team = User.query.filter_by(manager_id=manager_id).all()
    results = []
    for member in team:
        enrollments = Enrollment.query.filter_by(user_id=member.id).all()
        completed = sum(1 for e in enrollments if e.status == 'Completed')
        results.append({
            "employee_name": member.name,
            "department": member.department,
            "enrolled_count": len(enrollments),
            "completed_count": completed,
            "completion_rate": (completed / len(enrollments) * 100) if enrollments else 0.0
        })
    return jsonify(results), 200

@analytics_bp.route('/hr/overview', methods=['GET'])
@role_required(['hr_admin'])
def get_hr_overview():
    total_users = User.query.count()
    total_courses = Course.query.count()
    total_enrollments = Enrollment.query.count()
    completed_enrollments = Enrollment.query.filter_by(status='Completed').count()
    rate = (completed_enrollments / total_enrollments * 100) if total_enrollments > 0 else 0.0

    return jsonify({
        "total_workforce": total_users,
        "available_courses": total_courses,
        "active_enrollments": total_enrollments,
        "org_completion_rate": round(rate, 1)
    }), 200
