from odoo import http
from odoo.http import request


class DayflowAPI(http.Controller):

    # =========================================================
    # HELPERS
    # =========================================================

    def _check_model(self, model_name):
        if model_name not in request.env:
            return None
        return request.env[model_name]

    def _serialize(self, record):
        fields = record._fields
        data = {"id": record.id}

        for name, field in fields.items():
            if name in ("id", "create_uid", "write_uid", "create_date", "write_date"):
                continue

            try:
                value = record[name]

                if field.type == "many2one":
                    data[name] = (
                        {
                            "id": value.id,
                            "name": value.display_name,
                        }
                        if value
                        else None
                    )

                elif field.type in ("one2many", "many2many"):
                    data[name] = [
                        {
                            "id": r.id,
                            "name": r.display_name,
                        }
                        for r in value
                    ]

                elif field.type in ("date", "datetime"):
                    data[name] = str(value) if value else None

                else:
                    data[name] = value

            except Exception:
                data[name] = None

        return data

    def _get_records(self, model_name, limit=100):
        model = self._check_model(model_name)

        if not model:
            return {
                "success": False,
                "error": f"Model {model_name} not found",
            }

        model.check_access_rights("read")

        records = model.search([], limit=min(int(limit), 500))

        return {
            "success": True,
            "count": len(records),
            "data": [self._serialize(r) for r in records],
        }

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
        return self._get_records("dayflow.employee", limit)

    @http.route(
        "/api/dayflow/employees/get",
        type="jsonrpc",
        auth="user",
        methods=["POST"],
    )
    def employee_get(self, employee_id=None):

        if not employee_id:
            return {
                "success": False,
                "error": "employee_id is required",
            }

        model = self._check_model("dayflow.employee")

        if not model:
            return {
                "success": False,
                "error": "Employee model not found",
            }

        model.check_access_rights("read")

        employee = model.browse(int(employee_id))

        if not employee.exists():
            return {
                "success": False,
                "error": "Employee not found",
            }

        return {
            "success": True,
            "data": self._serialize(employee),
        }

    @http.route(
        "/api/dayflow/employees/create",
        type="jsonrpc",
        auth="user",
        methods=["POST"],
    )
    def employee_create(self, values=None):

        if not isinstance(values, dict):
            return {
                "success": False,
                "error": "values must be an object",
            }

        model = self._check_model("dayflow.employee")

        if not model:
            return {
                "success": False,
                "error": "Employee model not found",
            }

        model.check_access_rights("create")

        clean_values = {
            key: value
            for key, value in values.items()
            if key in model._fields and not key.startswith("__")
        }

        if not clean_values:
            return {
                "success": False,
                "error": "No valid fields supplied",
            }

        employee = model.create(clean_values)

        return {
            "success": True,
            "message": "Employee created",
            "data": self._serialize(employee),
        }

    @http.route(
        "/api/dayflow/employees/update",
        type="jsonrpc",
        auth="user",
        methods=["POST"],
    )
    def employee_update(self, employee_id=None, values=None):

        if not employee_id:
            return {
                "success": False,
                "error": "employee_id is required",
            }

        if not isinstance(values, dict):
            return {
                "success": False,
                "error": "values must be an object",
            }

        model = self._check_model("dayflow.employee")

        if not model:
            return {
                "success": False,
                "error": "Employee model not found",
            }

        model.check_access_rights("write")

        employee = model.browse(int(employee_id))

        if not employee.exists():
            return {
                "success": False,
                "error": "Employee not found",
            }

        clean_values = {
            key: value
            for key, value in values.items()
            if key in model._fields and not key.startswith("__")
        }

        employee.write(clean_values)

        return {
            "success": True,
            "message": "Employee updated",
            "data": self._serialize(employee),
        }

    @http.route(
        "/api/dayflow/employees/delete",
        type="jsonrpc",
        auth="user",
        methods=["POST"],
    )
    def employee_delete(self, employee_id=None):

        if not employee_id:
            return {
                "success": False,
                "error": "employee_id is required",
            }

        model = self._check_model("dayflow.employee")

        if not model:
            return {
                "success": False,
                "error": "Employee model not found",
            }

        model.check_access_rights("unlink")

        employee = model.browse(int(employee_id))

        if not employee.exists():
            return {
                "success": False,
                "error": "Employee not found",
            }

        employee.unlink()

        return {
            "success": True,
            "message": "Employee deleted",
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
        return self._get_records("dayflow.attendance", limit)

    @http.route(
        "/api/dayflow/attendance/create",
        type="jsonrpc",
        auth="user",
        methods=["POST"],
    )
    def attendance_create(self, values=None):

        if not isinstance(values, dict):
            return {
                "success": False,
                "error": "values must be an object",
            }

        model = self._check_model("dayflow.attendance")

        if not model:
            return {
                "success": False,
                "error": "Attendance model not found",
            }

        model.check_access_rights("create")

        clean_values = {
            key: value
            for key, value in values.items()
            if key in model._fields
        }

        record = model.create(clean_values)

        return {
            "success": True,
            "data": self._serialize(record),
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
        return self._get_records("dayflow.leave", limit)

    @http.route(
        "/api/dayflow/leaves/create",
        type="jsonrpc",
        auth="user",
        methods=["POST"],
    )
    def leave_create(self, values=None):

        if not isinstance(values, dict):
            return {
                "success": False,
                "error": "values must be an object",
            }

        model = self._check_model("dayflow.leave")

        if not model:
            return {
                "success": False,
                "error": "Leave model not found",
            }

        model.check_access_rights("create")

        clean_values = {
            key: value
            for key, value in values.items()
            if key in model._fields
        }

        record = model.create(clean_values)

        return {
            "success": True,
            "data": self._serialize(record),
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
        return self._get_records("dayflow.payroll", limit)

    @http.route(
        "/api/dayflow/payroll/create",
        type="jsonrpc",
        auth="user",
        methods=["POST"],
    )
    def payroll_create(self, values=None):

        if not isinstance(values, dict):
            return {
                "success": False,
                "error": "values must be an object",
            }

        model = self._check_model("dayflow.payroll")

        if not model:
            return {
                "success": False,
                "error": "Payroll model not found",
            }

        model.check_access_rights("create")

        clean_values = {
            key: value
            for key, value in values.items()
            if key in model._fields
        }

        record = model.create(clean_values)

        return {
            "success": True,
            "data": self._serialize(record),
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

        result = {}

        models = {
            "employees": "dayflow.employee",
            "attendance": "dayflow.attendance",
            "leaves": "dayflow.leave",
            "payroll": "dayflow.payroll",
        }

        for key, model_name in models.items():
            model = self._check_model(model_name)

            if model:
                try:
                    model.check_access_rights("read")
                    result[key] = model.search_count([])
                except Exception:
                    result[key] = 0
            else:
                result[key] = 0

        return {
            "success": True,
            "data": result,
        }