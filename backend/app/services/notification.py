def send_course_enrollment_notification(course_title, instructor_name, recipients):
    # Simulated SMTP notification dispatch as per spec Module 2
    print(f"[EMAIL NOTIFICATION DISPATCHED] New course: '{course_title}' by {instructor_name} to {len(recipients)} organization members")
    return True
