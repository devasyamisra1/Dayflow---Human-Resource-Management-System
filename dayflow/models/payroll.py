from odoo import api, fields, models


class DayflowPayroll(models.Model):
    _name = "dayflow.payroll"
    _description = "Dayflow Payroll"
    _order = "year desc, month desc"

    employee_id = fields.Many2one(
        "dayflow.employee",
        string="Employee",
        required=True,
        ondelete="cascade",
    )

    month = fields.Selection(
        [
            ("1", "January"),
            ("2", "February"),
            ("3", "March"),
            ("4", "April"),
            ("5", "May"),
            ("6", "June"),
            ("7", "July"),
            ("8", "August"),
            ("9", "September"),
            ("10", "October"),
            ("11", "November"),
            ("12", "December"),
        ],
        string="Month",
        required=True,
    )

    year = fields.Integer(
        string="Year",
        required=True,
    )

    basic_salary = fields.Float(
        string="Basic Salary",
    )

    allowances = fields.Float(
        string="Allowances",
    )

    deductions = fields.Float(
        string="Deductions",
    )

    net_salary = fields.Float(
        string="Net Salary",
        compute="_compute_net_salary",
        store=True,
    )

    state = fields.Selection(
        [
            ("draft", "Draft"),
            ("processed", "Processed"),
            ("paid", "Paid"),
        ],
        string="Status",
        default="draft",
        required=True,
    )

    @api.depends(
        "basic_salary",
        "allowances",
        "deductions",
    )
    def _compute_net_salary(self):
        for record in self:
            record.net_salary = (
                record.basic_salary
                + record.allowances
                - record.deductions
            )