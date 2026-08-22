from odoo import fields, models


class DayflowEmployee(models.Model):
    _name = "dayflow.employee"
    _description = "Dayflow Employee"
    _order = "name"

    name = fields.Char(
        string="Full Name",
        required=True,
    )

    employee_id = fields.Char(
        string="Employee ID",
        required=True,
        index=True,
    )

    email = fields.Char(
        string="Work Email",
    )

    phone = fields.Char(
        string="Phone",
    )

    job_title = fields.Char(
        string="Job Title",
    )

    department = fields.Char(
        string="Department",
    )

    joining_date = fields.Date(
        string="Joining Date",
    )

    status = fields.Selection(
        [
            ("active", "Active"),
            ("inactive", "Inactive"),
        ],
        string="Status",
        default="active",
        required=True,
    )