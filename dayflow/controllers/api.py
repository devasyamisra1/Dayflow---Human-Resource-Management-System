from odoo import http
from odoo.http import request


class DayflowAPI(http.Controller):

    # =========================================================
    # HEALTH
    # =========================================================

    @http.route(
        "/api/dayflow/health",
        type="jsonrpc",
        auth="user",
        methods=["POST"],
    )
    def health(self):
        return {
            "success": True,
            "service": "Dayflow HRMS",
            "status": "online",
        }

    # =========================================================
    # EMPLOYEES
    # =========================================================

    @http.route(
        "/api/dayflow/employees",
        type="jsonrpc",
        auth="user",
        methods=["POST"],
    )
    def employees(self, limit=100):

        Employee = request.env["dayflow.employee"]

        try:
            limit = max(1, min(int(limit), 500))
        except (TypeError, ValueError):
            limit = 100

        records = Employee.search([], limit=limit)

        return {
            "success": True,
            "count": len(records),
            "data": [
                {
                    "id": r.id,
                    "employee_id": r.employee_id,
                    "name": r.name,
                    "email": r.email,
                    "phone": r.phone,
                    "job_title": r.job_title,
                    "department": r.department,
                    "joining_date": (
                        str(r.joining_date)
                        if r.joining_date
                        else None
                    ),
                    "status": r.status,
                }
                for r in records
            ],
        }

    # =========================================================
    # ATTENDANCE
    # =========================================================

    @http.route(
        "/api/dayflow/attendance",
        type="jsonrpc",
        auth="user",
        methods=["POST"],
    )
    def attendance(self, limit=100):

        Attendance = request.env["dayflow.attendance"]

        try:
            limit = max(1, min(int(limit), 500))
        except (TypeError, ValueError):
            limit = 100

        records = Attendance.search([], limit=limit)

        return {
            "success": True,
            "count": len(records),
            "data": [
                {
                    "id": r.id,
                    "employee_id": r.employee_id.id,
                    "employee_name": r.employee_id.display_name,
                    "check_in": (
                        str(r.check_in)
                        if r.check_in
                        else None
                    ),
                    "check_out": (
                        str(r.check_out)
                        if r.check_out
                        else None
                    ),
                    "status": r.status,
                    "notes": r.notes,
                }
                for r in records
            ],
        }

    # =========================================================
    # LEAVE
    # =========================================================

    @http.route(
        "/api/dayflow/leaves",
        type="jsonrpc",
        auth="user",
        methods=["POST"],
    )
    def leaves(self, limit=100):

        Leave = request.env["dayflow.leave"]

        try:
            limit = max(1, min(int(limit), 500))
        except (TypeError, ValueError):
            limit = 100

        records = Leave.search([], limit=limit)

        data = []

        for r in records:
            item = {
                "id": r.id,
            }

            for field_name in r._fields:
                if field_name in (
                    "id",
                    "create_uid",
                    "write_uid",
                    "create_date",
                    "write_date",
                ):
                    continue

                try:
                    value = r[field_name]

                    if hasattr(value, "ids"):
                        item[field_name] = value.ids
                    else:
                        item[field_name] = (
                            str(value)
                            if value is not False
                            else None
                        )
                except Exception:
                    item[field_name] = None

            data.append(item)

        return {
            "success": True,
            "count": len(data),
            "data": data,
        }

    # =========================================================
    # PAYROLL
    # =========================================================

    @http.route(
        "/api/dayflow/payroll",
        type="jsonrpc",
        auth="user",
        methods=["POST"],
    )
    def payroll(self, limit=100):

        Payroll = request.env["dayflow.payroll"]

        try:
            limit = max(1, min(int(limit), 500))
        except (TypeError, ValueError):
            limit = 100

        records = Payroll.search([], limit=limit)

        data = []

        for r in records:
            item = {
                "id": r.id,
            }

            for field_name in r._fields:
                if field_name in (
                    "id",
                    "create_uid",
                    "write_uid",
                    "create_date",
                    "write_date",
                ):
                    continue

                try:
                    value = r[field_name]

                    if hasattr(value, "ids"):
                        item[field_name] = value.ids
                    else:
                        item[field_name] = (
                            str(value)
                            if value is not False
                            else None
                        )
                except Exception:
                    item[field_name] = None

            data.append(item)

        return {
            "success": True,
            "count": len(data),
            "data": data,
        }

    # =========================================================
    # DASHBOARD
    # =========================================================

    @http.route(
        "/api/dayflow/dashboard",
        type="jsonrpc",
        auth="user",
        methods=["POST"],
    )
    def dashboard(self):

        return {
            "success": True,
            "data": {
                "employees": request.env[
                    "dayflow.employee"
                ].search_count([]),

                "attendance": request.env[
                    "dayflow.attendance"
                ].search_count([]),

                "leaves": request.env[
                    "dayflow.leave"
                ].search_count([]),

                "payroll": request.env[
                    "dayflow.payroll"
                ].search_count([]),
            },
        }