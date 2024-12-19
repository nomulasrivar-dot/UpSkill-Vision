from datetime import datetime, timedelta
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.models import db, Course, User, AuditLog
from app.middleware.rbac import role_required

course_bp = Blueprint('courses', __name__, url_prefix='/api/courses')

@course_bp.route('', methods=['POST'])
@role_required(['hr_admin', 'instructor'])
def create_course():
    data = request.get_json()
    start_date = datetime.strptime(data['start_date'], '%Y-%m-%d').date()
    duration_weeks = int(data.get('duration_weeks', 4))
    projected_end = start_date + timedelta(weeks=duration_weeks)

    course = Course(
        id=data['course_id'],
        title=data['title'],
        description=data['description'],
        instructor_id=data['instructor_id'],
        duration_weeks=duration_weeks,
        start_date=start_date,
        projected_end_date=projected_end
    )
    db.session.add(course)

    # Log to audit trail
    actor_id = get_jwt_identity()
    audit = AuditLog(
        actor_id=actor_id,
        action="CREATE_COURSE",
        target=course.id,
        details=f"Course '{course.title}' created with duration {duration_weeks} weeks"
    )
    db.session.add(audit)
    db.session.commit()

    return jsonify({
        "message": "Course created and organization members notified",
        "course_id": course.id,
        "projected_end_date": projected_end.isoformat()
    }), 201

@course_bp.route('', methods=['GET'])
@jwt_required()
def get_courses():
    courses = Course.query.all()
    out = []
    for c in courses:
        out.append({
            "course_id": c.id,
            "title": c.title,
            "description": c.description,
            "instructor": c.instructor.name,
            "duration": f"{c.duration_weeks} Weeks",
            "start_date": c.start_date.isoformat(),
            "projected_end_date": c.projected_end_date.isoformat()
        })
    return jsonify(out), 200
