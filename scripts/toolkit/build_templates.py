#!/usr/bin/env python3
"""Builds the three Toolkit Excel templates into public/downloads/.

Usage (from the repo root):
    python3 scripts/toolkit/build_templates.py

Requires openpyxl. The workbooks use only simple formulas (IF, INDEX, MATCH, EDATE, MAX, AVERAGE)
so they open the same way in Excel, LibreOffice and Google Sheets. All sample rows describe the
fictional bank Avon & Wessex Bank (AWB) and the fictional vendors "Vendor A", "Vendor B" and "Vendor C".
"""
import sys
from datetime import date
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.properties import PageSetupProperties

OUT = Path(__file__).resolve().parents[2] / "public" / "downloads"

NAVY = "1F2A44"
INPUT_FILL = PatternFill("solid", fgColor="FFFFFF")
CALC_FILL = PatternFill("solid", fgColor="EEF2F7")
HEAD_FILL = PatternFill("solid", fgColor=NAVY)
BANNER_FILL = PatternFill("solid", fgColor="FFF4D6")
HEAD_FONT = Font(bold=True, color="FFFFFF", name="Calibri", size=11)
BODY_FONT = Font(name="Calibri", size=11)
THIN = Side(style="thin", color="C9D1DC")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")

DISCLAIMER = (
    "Educational template. Not legal, regulatory, model validation or other professional advice. "
    "Adapt it to your own policies and check it with your own risk, compliance and legal teams before use."
)
FICTION = (
    "The sample rows describe Avon & Wessex Bank (AWB), a fictional UK bank, and fictional vendors. "
    "They are illustrations, not real institutions, systems or vendor notices. Delete them before you use the sheet."
)
SOURCE = "Source: LorvexAI, https://lorvexai.com/toolkit/"
VERSION = "1.0"
UPDATED = "1 December 2026"  # keep in step with TEMPLATES in app/toolkit/page.tsx
VERSION_LINE = f"Version {VERSION}. Last updated {UPDATED}."


def readme(wb, title, purpose, steps, notes):
    ws = wb.active
    ws.title = "Read me"
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 110
    rows = [(title, Font(bold=True, size=16, color=NAVY)), (VERSION_LINE, Font(italic=True, size=10, color="5A6475")),
            ("", None), (purpose, BODY_FONT), ("", None),
            ("How to use it", Font(bold=True, size=12, color=NAVY))]
    rows += [(f"{i}. {s}", BODY_FONT) for i, s in enumerate(steps, 1)]
    rows += [("", None), ("Notes", Font(bold=True, size=12, color=NAVY))]
    rows += [(n, BODY_FONT) for n in notes]
    rows += [("", None), ("About the sample data", Font(bold=True, size=12, color=NAVY)), (FICTION, BODY_FONT),
             ("", None), ("Not professional advice", Font(bold=True, size=12, color=NAVY)), (DISCLAIMER, BODY_FONT),
             ("", None), (SOURCE, Font(italic=True, size=10, color="5A6475"))]
    for i, (text, font) in enumerate(rows, 1):
        c = ws.cell(row=i, column=1, value=text)
        c.alignment = Alignment(wrap_text=True, vertical="top")
        if font:
            c.font = font
    return ws


def banner(ws, text, ncols):
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=ncols)
    c = ws.cell(row=1, column=1, value=text)
    c.fill = BANNER_FILL
    c.font = Font(bold=True, size=10, color="5C4400")
    c.alignment = Alignment(wrap_text=True, vertical="center")
    ws.row_dimensions[1].height = 32


def header(ws, row, names, widths):
    for i, (name, w) in enumerate(zip(names, widths), 1):
        c = ws.cell(row=row, column=i, value=name)
        c.fill, c.font, c.border = HEAD_FILL, HEAD_FONT, BORDER
        c.alignment = Alignment(wrap_text=True, vertical="center")
        ws.column_dimensions[get_column_letter(i)].width = w
    ws.row_dimensions[row].height = 46


def style_body(ws, first, last, ncols, calc_cols=(), date_cols=()):
    for r in range(first, last + 1):
        for c in range(1, ncols + 1):
            cell = ws.cell(row=r, column=c)
            cell.font, cell.border, cell.alignment = BODY_FONT, BORDER, WRAP
            cell.fill = CALC_FILL if c in calc_cols else INPUT_FILL
            if c in date_cols:
                cell.number_format = "dd/mm/yyyy"


def add_list(ws, lists_ws, col_letter, items, header_text, cell_range):
    lists_ws[f"{col_letter}1"] = header_text
    lists_ws[f"{col_letter}1"].font = Font(bold=True)
    for i, v in enumerate(items, 2):
        lists_ws[f"{col_letter}{i}"] = v
    lists_ws.column_dimensions[col_letter].width = 34
    if not cell_range:
        return
    dv = DataValidation(type="list", formula1=f"=Lists!${col_letter}$2:${col_letter}${len(items) + 1}", allow_blank=True)
    dv.error, dv.errorTitle = "Pick a value from the list, or edit the Lists sheet to add one.", "Not in list"
    ws.add_data_validation(dv)
    dv.add(cell_range)


def finish(wb, filename, main, area):
    """Save the workbook. If PREVIEW_DIR is set, also save a copy that prints only `area` of `main`, for preview images."""
    import os
    wb.save(OUT / filename)
    pdir = os.environ.get("PREVIEW_DIR")
    if not pdir:
        return
    for ws in wb.worksheets:
        if ws.title != main:
            ws.sheet_state = "hidden"
    ws = wb[main]
    wb.active = wb.worksheets.index(ws)
    ws.print_area = area
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 1
    ws.sheet_properties.pageSetUpPr = PageSetupProperties(fitToPage=True)
    ws.print_options.gridLines = False
    Path(pdir).mkdir(parents=True, exist_ok=True)
    wb.save(Path(pdir) / filename.replace(".xlsx", "-preview.xlsx"))


def d(y, m, day):
    return date(y, m, day)


# ---------------------------------------------------------------- 1. AI model inventory
def build_inventory():
    wb = Workbook()
    readme(
        wb,
        "AWB AI model inventory template",
        "A minimum useful register of the AI models, tools and workflows a bank uses, with enough detail to support risk decisions. "
        "It covers machine learning models, LLM workflows, RAG systems, agentic workflows and vendor AI features.",
        [
            "Replace the sample AWB rows on the Inventory sheet with your own use cases. Keep one row per use case.",
            "Give every row a stable ID. Do not reuse an ID after a use case is retired.",
            "Pick a materiality tier. The Use-case risk tiering worksheet in this toolkit is one way to reach an indicative tier.",
            "Set the last review date. The next review date is calculated from the review intervals on the Lists sheet.",
            "Edit the drop-down values and review intervals on the Lists sheet to match your own policy.",
        ],
        [
            "Grey cells are calculated. White cells are for you to fill in.",
            "The review intervals (6, 12 and 24 months) are placeholders for illustration. Use the intervals in your own model risk policy.",
            "If you use a vendor model, record the model name and the version you have pinned or approved, so a vendor change can be traced to a row.",
            "The vendor model change log in this toolkit uses the Inventory ID to link vendor changes back to this register.",
        ],
    )
    ws = wb.create_sheet("Inventory")
    lists = wb.create_sheet("Lists")
    ws.sheet_view.showGridLines = False
    names = ["ID", "Use-case name", "Business owner", "Process supported", "Model or tool type", "Model and version",
             "Provider", "Data used", "Output type", "Human oversight", "Materiality tier", "Approval status",
             "Monitoring owner", "Last review date", "Next review due", "Notes"]
    widths = [9, 30, 24, 30, 20, 30, 18, 34, 24, 34, 12, 22, 24, 14, 14, 36]
    ncols = len(names)
    banner(ws, FICTION + " " + DISCLAIMER, ncols)
    header(ws, 2, names, widths)

    rows = [
        ["AI-001", "Regulatory change assistant", "Head of Regulatory Compliance",
         "Horizon scanning and policy mapping", "RAG system", "Hosted LLM (Vendor A), version pinned; embedding model (Vendor C)",
         "Vendor A, Vendor C", "Public regulatory texts; AWB internal policy library", "Drafts summaries with citations",
         "A named reviewer checks every output before it is used", "Tier 2", "Approved with conditions", "Compliance Change Manager",
         d(2026, 9, 15), None, "Conditions: citations required, review queue stays on."],
        ["AI-002", "Retail credit scorecard challenger", "Head of Retail Credit Risk",
         "Retail lending decision support", "Machine learning model", "Gradient boosted trees, internal build, v2.3",
         "Internal", "Application and bureau data; repayment history", "Scores applications",
         "Credit officers can override; overrides logged", "Tier 3", "Approved", "Model Risk Management",
         d(2026, 7, 2), None, "Independently validated before go-live."],
        ["AI-003", "Meeting notes summariser", "Head of Operations",
         "Internal meeting follow-up", "Vendor AI feature", "Feature inside the collaboration suite (Vendor B)",
         "Vendor B", "Meeting audio and transcripts", "Drafts minutes and actions",
         "Meeting owner edits and circulates", "Tier 2", "Approved with conditions", "IT Service Owner",
         d(2026, 10, 20), None, "Raised from Tier 1 after a vendor terms change. See change log CL-002."],
        ["AI-004", "Complaints triage classifier", "Head of Customer Care",
         "Routing of incoming complaints", "Machine learning model", "Text classifier, internal build, v1.1",
         "Internal", "Complaint text; product type", "Suggests a category and priority",
         "Handler confirms category before the case is opened", "Tier 2", "Pilot", "Customer Care MI Lead",
         d(2026, 8, 12), None, "Pilot in one team only."],
        ["AI-005", "Regulatory report reconciliation agent", "Head of Regulatory Reporting",
         "Reconciling report figures to source ledgers", "Agentic workflow", "Hosted LLM (Vendor A) with read-only database tools",
         "Vendor A", "Ledger extracts; prior-period reports", "Flags breaks and drafts explanations",
         "Analyst approves each proposed explanation; agent has no write access", "Tier 3", "Experimental, not approved for production",
         "Regulatory Reporting Controller", d(2026, 10, 5), None, "Sandbox only. No live submissions."],
        ["AI-006", "Customer FAQ assistant (first version)", "Head of Digital",
         "Answering common website questions", "LLM workflow", "Hosted LLM (Vendor B), retired version",
         "Vendor B", "Public FAQ pages", "Answers questions in chat",
         "None at answer time; transcripts sampled weekly", "Tier 2", "Retired", "Digital Product Owner",
         d(2026, 3, 30), None, "Replaced by a retrieval-based design (see AI-001). Row kept for the audit trail."],
    ]
    first, last = 3, 3 + 60  # room for 60 rows; formulas are pre-filled so new rows work
    for i, row in enumerate(rows):
        for c, v in enumerate(row, 1):
            ws.cell(row=first + i, column=c, value=v)
    for r in range(first, last + 1):
        ws.cell(row=r, column=15, value=f'=IF(OR(N{r}="",K{r}=""),"",EDATE(N{r},INDEX(Lists!$H$2:$H$4,MATCH(K{r},Lists!$G$2:$G$4,0))))')
    style_body(ws, first, last, ncols, calc_cols=(15,), date_cols=(14, 15))

    add_list(ws, lists, "A", ["Machine learning model", "LLM workflow", "RAG system", "Agentic workflow", "Vendor AI feature", "Prompt template library"],
             "Model or tool type", f"E{first}:E{last}")
    add_list(ws, lists, "B", ["Drafts content", "Summarises", "Scores", "Recommends", "Predicts", "Executes actions"],
             "Output types (reference only)", None)
    add_list(ws, lists, "C", ["Experimental, not approved for production", "Pilot", "Approved", "Approved with conditions", "Restricted", "Retired"],
             "Approval status", f"L{first}:L{last}")
    lists["G1"], lists["H1"] = "Materiality tier", "Review interval (months)"
    for i, (t, m) in enumerate([("Tier 1", 24), ("Tier 2", 12), ("Tier 3", 6)], 2):
        lists[f"G{i}"], lists[f"H{i}"] = t, m
    lists["G1"].font = lists["H1"].font = Font(bold=True)
    lists.column_dimensions["G"].width = 18
    lists.column_dimensions["H"].width = 26
    dv = DataValidation(type="list", formula1="=Lists!$G$2:$G$4", allow_blank=True)
    ws.add_data_validation(dv)
    dv.add(f"K{first}:K{last}")
    ws.freeze_panes = "C3"
    ws.auto_filter.ref = f"A2:{get_column_letter(ncols)}{last}"
    finish(wb, "awb-ai-model-inventory.xlsx", "Inventory", "A2:K8")


# ---------------------------------------------------------------- 2. Use-case risk tiering worksheet
def build_tiering():
    wb = Workbook()
    readme(
        wb,
        "AWB use-case risk tiering worksheet",
        "Scores an AI use case on a small set of factors and suggests a materiality tier, so governance depth can follow business impact. "
        "It follows a simple impact and complexity matrix. The suggested tier is a starting point for challenge, not a decision.",
        [
            "Add one row per use case on the Tiering sheet. Use the same ID as in your inventory.",
            "Score each of the nine factors from 1 (low) to 3 (high). The Scales sheet explains what each score means.",
            "Impact is the highest score among the four impact factors. Complexity is the rounded average of the five complexity and exposure factors.",
            "The suggested tier comes from the matrix on the Scales sheet. Edit the matrix to reflect your own policy.",
            "Record any override in the Proposed tier column with a written rationale, and name who challenged the score.",
        ],
        [
            "Grey cells are calculated. White cells are for you to fill in.",
            "Taking the highest impact score is deliberately cautious: one high impact factor is enough to raise the impact rating.",
            "Scores are judgements. Tiering works best when someone other than the use-case owner reviews them.",
            "The matrix and the scoring rules are illustrative. They are not a regulatory standard.",
            "The shape is similar to the materiality and complexity ratings in PRA SS1/23, but the definitions here are simpler and are not taken from it. Check your own policy and the supervisory text.",
        ],
    )
    ws = wb.create_sheet("Tiering")
    sc = wb.create_sheet("Scales")
    ws.sheet_view.showGridLines = False
    names = ["ID", "Use case", "Business owner",
             "Financial impact", "Customer or conduct impact", "Regulatory reporting impact", "Prudential or operational risk impact",
             "Degree of automation", "Complexity and explainability", "Data sensitivity", "Third-party dependency", "Reversibility of errors",
             "Impact score", "Complexity score", "Suggested tier", "Proposed tier", "Rationale or override reason",
             "Challenged by", "Date scored"]
    widths = [9, 32, 26, 12, 14, 14, 16, 13, 15, 12, 13, 14, 10, 12, 12, 12, 44, 22, 13]
    ncols = len(names)
    banner(ws, FICTION + " " + DISCLAIMER, ncols)
    header(ws, 2, names, widths)

    rows = [
        ["AI-001", "Regulatory change assistant", "Head of Regulatory Compliance", 1, 1, 2, 1, 1, 2, 1, 2, 1, None, None, None, "Tier 2",
         "Suggested tier accepted. Every output is reviewed by a person before use.", "Model Risk Management", d(2026, 9, 10)],
        ["AI-002", "Retail credit scorecard challenger", "Head of Retail Credit Risk", 3, 3, 2, 3, 2, 3, 3, 1, 3, None, None, None, "Tier 3",
         "Suggested tier accepted. Drives lending outcomes for customers.", "Model Risk Management", d(2026, 6, 20)],
        ["AI-003", "Meeting notes summariser", "Head of Operations", 1, 1, 1, 1, 1, 2, 2, 3, 1, None, None, None, "Tier 2",
         "Raised from Tier 1. Vendor terms changed and meetings can contain confidential material. Review again after the contract check.",
         "Information Security", d(2026, 10, 22)],
        ["AI-004", "Complaints triage classifier", "Head of Customer Care", 1, 2, 1, 1, 2, 2, 2, 1, 2, None, None, None, "Tier 2",
         "Suggested tier accepted. Pilot only, one team.", "Compliance Monitoring", d(2026, 8, 5)],
        ["AI-005", "Regulatory report reconciliation agent", "Head of Regulatory Reporting", 2, 1, 3, 2, 2, 3, 2, 2, 2, None, None, None, "Tier 3",
         "Suggested tier accepted. Touches regulatory reporting, so formal governance applies before any production use.",
         "Model Risk Management", d(2026, 9, 30)],
    ]
    first, last = 3, 3 + 60
    for i, row in enumerate(rows):
        for c, v in enumerate(row, 1):
            ws.cell(row=first + i, column=c, value=v)
    for r in range(first, last + 1):
        ws.cell(row=r, column=13, value=f'=IF(COUNT(D{r}:G{r})=0,"",MAX(D{r}:G{r}))')
        ws.cell(row=r, column=14, value=f'=IF(COUNT(H{r}:L{r})=0,"",ROUND(AVERAGE(H{r}:L{r}),0))')
        ws.cell(row=r, column=15, value=f'=IF(OR(M{r}="",N{r}=""),"",INDEX(Scales!$B$16:$D$18,M{r},N{r}))')
    style_body(ws, first, last, ncols, calc_cols=(13, 14, 15), date_cols=(19,))
    for r in range(first, last + 1):
        for c in list(range(4, 15)) + [16]:
            ws.cell(row=r, column=c).alignment = Alignment(horizontal="center", vertical="top", wrap_text=True)

    dv = DataValidation(type="list", formula1='"1,2,3"', allow_blank=True)
    dv.error, dv.errorTitle = "Score from 1 (low) to 3 (high).", "Score out of range"
    ws.add_data_validation(dv)
    dv.add(f"D{first}:L{last}")
    dvt = DataValidation(type="list", formula1='"Tier 1,Tier 2,Tier 3"', allow_blank=True)
    ws.add_data_validation(dvt)
    dvt.add(f"P{first}:P{last}")
    ws.freeze_panes = "D3"
    ws.auto_filter.ref = f"A2:{get_column_letter(ncols)}{last}"

    # Scales sheet
    sc.sheet_view.showGridLines = False
    sc.column_dimensions["A"].width = 38
    for col in "BCD":
        sc.column_dimensions[col].width = 44
    sc["A1"], sc["A1"].font = "Scoring scales (illustrative)", Font(bold=True, size=14, color=NAVY)
    for i, h in enumerate(["Factor", "1 (low)", "2 (medium)", "3 (high)"], 1):
        c = sc.cell(row=3, column=i, value=h)
        c.fill, c.font, c.border = HEAD_FILL, HEAD_FONT, BORDER
    scale = [
        ("Financial impact", "Negligible effect on income, cost or capital", "Moderate effect that a business line could absorb", "Material effect on income, cost or capital"),
        ("Customer or conduct impact", "No customer-facing effect", "Indirect effect, or customers can easily seek redress", "Directly affects customer outcomes, pricing or access"),
        ("Regulatory reporting impact", "No effect on regulatory returns", "Supports preparation of a return, with manual checks", "Figures flow into a regulatory submission"),
        ("Prudential or operational risk impact", "Little effect on capital, liquidity, credit, market or operational risk", "Informs a risk view that others also check", "Drives a risk measure, limit or control"),
        ("Degree of automation", "A person makes every decision", "A person approves each output", "Acts without a person in the loop"),
        ("Complexity and explainability", "Simple and easy to explain", "Some opacity, explainable with effort", "Hard to explain or to test fully"),
        ("Data sensitivity", "Public or non-sensitive data", "Internal or confidential business data", "Personal, customer or special category data"),
        ("Third-party dependency", "Built and run in-house", "Relies on a vendor with a working alternative", "Relies on a vendor with no practical alternative"),
        ("Reversibility of errors", "Errors are caught and fixed with little cost", "Errors take effort to unwind", "Errors are hard or impossible to reverse"),
    ]
    for r, row in enumerate(scale, 4):
        for c, v in enumerate(row, 1):
            cell = sc.cell(row=r, column=c, value=v)
            cell.border, cell.alignment, cell.font = BORDER, WRAP, BODY_FONT
    sc["A14"], sc["A14"].font = "Tier matrix (edit to match your policy)", Font(bold=True, size=12, color=NAVY)
    for i, h in enumerate(["Impact score  \\  Complexity score", "1 (low complexity)", "2 (medium complexity)", "3 (high complexity)"], 1):
        c = sc.cell(row=15, column=i, value=h)
        c.fill, c.font, c.border = HEAD_FILL, HEAD_FONT, BORDER
    matrix = [("1 (low impact)", "Tier 1", "Tier 1", "Tier 2"),
              ("2 (medium impact)", "Tier 2", "Tier 2", "Tier 3"),
              ("3 (high impact)", "Tier 3", "Tier 3", "Tier 3")]
    # INDEX range is B16:D18, so the matrix values sit in B:D and labels in A.
    for r, row in enumerate(matrix, 16):
        for c, v in enumerate(row, 1):
            cell = sc.cell(row=r, column=c, value=v)
            cell.border, cell.font = BORDER, BODY_FONT
            cell.alignment = Alignment(horizontal="center" if c > 1 else "left")
    notes = [
        "Tier 1 might allow lightweight registration and basic rules.",
        "Tier 2 might need a documented evidence pack, testing and periodic review.",
        "Tier 3 might trigger formal model risk governance, validation, senior approval and tighter monitoring.",
        "These descriptions are examples only. Set the consequences of each tier in your own policy.",
    ]
    for i, n in enumerate(notes, 20):
        sc.cell(row=i, column=1, value=n).font = BODY_FONT
    finish(wb, "awb-use-case-risk-tiering-worksheet.xlsx", "Tiering", "A2:P7")


# ---------------------------------------------------------------- 3. Vendor model change log
def build_changelog():
    wb = Workbook()
    readme(
        wb,
        "AWB vendor model change log",
        "A log of changes announced by AI model vendors, with an assessment of what each change means for the bank's inventory, "
        "validation and approvals. A vendor can retire a model, route a version alias to a newer model or change its terms, and the log "
        "records who looked at it and what was decided.",
        [
            "Add a row each time a vendor announces a change that could touch a model or feature you use.",
            "Link the row to the affected Inventory IDs from your AI model inventory.",
            "Record the effective or retirement date and paste the link to the vendor's own notice in the source column.",
            "Choose an assessment outcome, update the inventory if needed, then set the status. Days open is calculated.",
            "Review open rows on a regular schedule so retirement dates are not missed.",
        ],
        [
            "Grey cells are calculated. White cells are for you to fill in.",
            "The sample vendors are fictional and the sample source column is left as a placeholder. Always record the real vendor page.",
            "Vendor dates, terms and prices change. Check the vendor's own page before acting on any entry.",
            "The outcome list is a starting point. Replace it with the actions your validation and change policies recognise.",
        ],
    )
    ws = wb.create_sheet("Change log")
    lists = wb.create_sheet("Lists")
    ws.sheet_view.showGridLines = False
    names = ["Log ID", "Date noticed", "Vendor", "Model or service", "Inventory ID(s) affected", "Change type", "Vendor notice date",
             "Effective or retirement date", "Source (vendor page)", "Summary of the change", "Potential impact on the bank",
             "Assessment owner", "Assessment outcome", "Inventory updated?", "Status", "Date closed", "Days open", "Notes"]
    widths = [9, 13, 14, 26, 16, 24, 13, 15, 26, 44, 44, 22, 18, 12, 14, 13, 10, 34]
    ncols = len(names)
    banner(ws, FICTION + " " + DISCLAIMER, ncols)
    header(ws, 2, names, widths)
    src = "Vendor notice (add URL)"
    rows = [
        ["CL-001", d(2026, 10, 6), "Vendor A", "Hosted LLM family X, pinned version", "AI-001, AI-005", "Version routing change",
         d(2026, 10, 1), d(2026, 12, 15), src,
         "The pinned version alias will route to a newer version from the effective date.",
         "Citation behaviour and refusal rates could change. The approved evidence pack was built on the pinned version.",
         "Model Risk Management", "Revalidate", "No", "In assessment", None, None, "Test set to be re-run before the effective date."],
        ["CL-002", d(2026, 10, 20), "Vendor B", "Meeting assistant feature", "AI-003", "Terms or data-handling change",
         d(2026, 10, 15), d(2026, 11, 15), src,
         "The vendor changed how long transcripts are retained by default.",
         "Meeting content can include confidential material, so the original low rating no longer fits.",
         "Information Security", "Re-tier", "Yes", "Closed", d(2026, 11, 10), None, "Raised to Tier 2. Contract check still to be completed."],
        ["CL-003", d(2026, 11, 3), "Vendor A", "Older model family, not in use at the bank", "None", "Deprecation notice",
         d(2026, 11, 1), d(2027, 2, 28), src,
         "An older model family is deprecated.",
         "None. No inventory row uses it.",
         "Model Risk Management", "No action", "Not needed", "Closed", d(2026, 11, 4), None, "Checked against inventory."],
        ["CL-004", d(2026, 11, 17), "Vendor C", "Embedding model", "AI-001", "Retirement",
         d(2026, 11, 14), d(2027, 3, 31), src,
         "The embedding model will be retired. Existing indexes must be rebuilt with the replacement model.",
         "Retrieval quality may change, and the document index needs a full rebuild and a new test run.",
         "Compliance Change Manager", "Migrate", "No", "Open", None, None, "Plan a migration window and a retest."],
    ]
    first, last = 3, 3 + 60
    for i, row in enumerate(rows):
        for c, v in enumerate(row, 1):
            ws.cell(row=first + i, column=c, value=v)
    for r in range(first, last + 1):
        ws.cell(row=r, column=17, value=f'=IF(B{r}="","",IF(P{r}<>"",P{r},TODAY())-B{r})')
    style_body(ws, first, last, ncols, calc_cols=(17,), date_cols=(2, 7, 8, 16))
    for r in range(first, last + 1):
        ws.cell(row=r, column=17).number_format = "0"

    add_list(ws, lists, "A", ["Release", "Version routing change", "Deprecation notice", "Retirement", "Terms or data-handling change",
                              "Pricing change", "Safety or policy change", "Other"], "Change type", f"F{first}:F{last}")
    add_list(ws, lists, "B", ["No action", "Monitor", "Revalidate", "Re-tier", "Migrate", "Exit"], "Assessment outcome", f"M{first}:M{last}")
    add_list(ws, lists, "C", ["Yes", "No", "Not needed"], "Inventory updated?", f"N{first}:N{last}")
    add_list(ws, lists, "D", ["Open", "In assessment", "Closed"], "Status", f"O{first}:O{last}")
    ws.freeze_panes = "C3"
    ws.auto_filter.ref = f"A2:{get_column_letter(ncols)}{last}"
    finish(wb, "awb-vendor-model-change-log.xlsx", "Change log", "A2:K6")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    build_inventory()
    build_tiering()
    build_changelog()
    print("Wrote templates to", OUT, file=sys.stderr)
