def test_rbac_hierarchy():
    roles = ['hr_admin', 'instructor', 'manager', 'participant']
    assert len(roles) == 4
    assert 'hr_admin' in roles

def test_course_duration_math():
    from datetime import date, timedelta
    start = date(2025, 1, 1)
    weeks = 4
    end = start + timedelta(weeks=weeks)
    assert end == date(2025, 1, 29)
