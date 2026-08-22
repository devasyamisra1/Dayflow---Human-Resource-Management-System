from odoo import fields, models


class DayflowLeave(models.Model):
    _name = "dayflow.leave"
    _description = "Dayflow Leave"
    _order = "start_date desc"

    employee_id = fields.Many2one(
        "dayflow.employee",
        string="Employee",
        required=True,
        ondelete="cascade",
    )

    leave_type = fields.Selection(
        [
            ("casual", "Casual Leave"),
            ("sick", "Sick Leave"),
            ("earned", "Earned Leave"),
            ("unpaid", "Unpaid Leave"),
        ],
        string="Leave Type",
        required=True,
    )

    start_date = fields.Date(
        string="Start Date",
        required=True,
    )

    end_date = fields.Date(
        string="End Date",
        required=True,
    )

    reason = fields.Text(
        string="Reason",
    )

    state = fields.Selection(
        [
            ("pending", "Pending"),
            ("approved", "Approved"),
            ("rejected", "Rejected"),
        ],
        string="Status",
        default="pending",
        required=True,
    )   