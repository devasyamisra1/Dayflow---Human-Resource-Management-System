from odoo import fields, models


class DayflowAttendance(models.Model):
    _name = "dayflow.attendance"
    _description = "Dayflow Attendance"
    _order = "check_in desc"

    employee_id = fields.Many2one(
        "dayflow.employee",
        string="Employee",
        required=True,
        ondelete="cascade",
    )

    check_in = fields.Datetime(
        string="Check In",
        required=True,
    )

    check_out = fields.Datetime(
        string="Check Out",
    )

    status = fields.Selection(
        [
            ("present", "Present"),
            ("late", "Late"),
            ("half_day", "Half Day"),
            ("absent", "Absent"),
        ],
        string="Status",
        default="present",
        required=True,
    )

    notes = fields.Text(
        string="Notes",
    )