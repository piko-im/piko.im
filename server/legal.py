"""The pages a payment reviewer and a customer both need to find.

Six routes: who runs Piko, how to reach us, and the four policies Razorpay
checks before it enables live payments and international cards.

Every fact that only the operator can supply sits in COMPANY below and is
rendered as a visible [placeholder], so it cannot be missed and is never
invented here.
"""

from flask import Blueprint, render_template

legal_bp = Blueprint("legal", __name__)

LAST_UPDATED = "27 December 2026"

COMPANY = {
    "product": "Piko",
    "legal_name": "pikoim",
    "address": "B-Block, MBR Enclave, Dwarka Sector-23, Delhi, 110077",
    "email": "pranjal@piko.im",
    "phone": "[support phone number]",
    "hours": "Monday to Friday, 10:00 to 18:00 IST",
    "grievance_name": "[grievance officer name]",
    "grievance_role": "[designation]",
    "grievance_email": "[grievance email]",
    "grievance_phone": "[grievance phone]",
    "city": "[city]",
    "gst": "Piko is not registered for GST, so GST is not charged on any payment",
}

# The footer and the policy pages both read this, so a new page is one line.
LEGAL_NAV = [
    ("legal.about", "About"),
    ("legal.contact", "Contact"),
    ("billing.pricing", "Pricing"),
    ("legal.terms", "Terms"),
    ("legal.privacy", "Privacy"),
    ("legal.refund", "Refunds"),
    ("legal.shipping", "Shipping"),
]


@legal_bp.app_context_processor
def _legal_context():
    return {"company": COMPANY, "legal_nav": LEGAL_NAV,
            "last_updated": LAST_UPDATED}


def _page(name):
    return render_template("legal/%s.html" % name)


@legal_bp.route("/about")
def about():
    return _page("about")


@legal_bp.route("/contact")
def contact():
    return _page("contact")


@legal_bp.route("/terms")
def terms():
    return _page("terms")


@legal_bp.route("/privacy")
def privacy():
    return _page("privacy")


@legal_bp.route("/refund")
def refund():
    return _page("refund")


@legal_bp.route("/shipping")
def shipping():
    return _page("shipping")
