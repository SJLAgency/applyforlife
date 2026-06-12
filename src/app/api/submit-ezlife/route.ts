import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { insured, rate, owner, beneficiaries } = body;

    // Build a summary for email notification
    const summary = [
      "=== EZLife Online Application ===",
      "",
      "--- Proposed Insured ---",
      `Name: ${insured?.firstName || ""} ${insured?.middleName || ""} ${insured?.lastName || ""}`,
      `DOB: ${insured?.dob || ""}`,
      `Sex: ${insured?.sex || ""}`,
      `Height: ${insured?.height || ""}`,
      `Weight: ${insured?.weight || ""}`,
      `Address: ${insured?.address || ""}, ${insured?.city || ""}, ${insured?.state || ""} ${insured?.zip || ""}`,
      `Home Phone: ${insured?.homePhone || ""}`,
      `Work Phone: ${insured?.workPhone || ""}`,
      `Cell: ${insured?.cell || ""}`,
      `Best Time: ${insured?.bestTime || ""}`,
      `Email: ${insured?.email || ""}`,
      `DL#: ${insured?.dlNumber || ""}`,
      `SSN: ${insured?.ssn || ""}`,
      `US Citizen: ${insured?.usCitizen || ""}`,
      `Birth Place: ${insured?.birthPlace || ""}`,
      `Occupation: ${insured?.occupation || ""}`,
      `Annual Income: $${insured?.annualIncome || ""}`,
      `Assets: $${insured?.assets || ""}`,
      `Liabilities: $${insured?.liabilities || ""}`,
      "",
      "--- Rate & Plan ---",
      `Carrier: ${rate?.carrier || ""}`,
      `Plan: ${rate?.plan || ""}`,
      `Face Amount: $${rate?.faceAmount || ""}`,
      `Rate Class: ${rate?.rateClass || ""}`,
      `Modal Premium: $${rate?.modalPremium || ""}`,
      `Mode: ${rate?.mode || ""}`,
      `Payment Plan: ${rate?.paymentPlan || ""}`,
      `Bind: ${rate?.bind || ""}`,
      `Riders: ${rate?.riders || ""}`,
      `Existing Insurance: ${rate?.existingInsurance || ""}`,
      `Replacement: ${rate?.replacement || ""}`,
      `Purpose: ${rate?.purpose || ""}`,
      "",
      "--- Owner Information ---",
      `Insured is Owner: ${owner?.isInsuredOwner || "Yes"}`,
    ];

    if (owner?.isInsuredOwner === "No") {
      summary.push(
        `Owner/Trust Name: ${owner?.ownerName || ""}`,
        `Trustee Name: ${owner?.trusteeName || ""}`,
        `Address: ${owner?.address || ""}, ${owner?.city || ""}, ${owner?.state || ""} ${owner?.zip || ""}`,
        `Tax ID#: ${owner?.taxId || ""}`,
        `Trust Date: ${owner?.trustDate || ""}`,
        `Trust State: ${owner?.trustState || ""}`,
        `Trust Type: ${owner?.trustType || ""}`
      );
    }

    summary.push("", "--- Beneficiaries ---");

    const addBeneficiary = (label: string, b: any) => {
      if (b?.fullName) {
        summary.push(
          `${label}: ${b.fullName}`,
          `  DOB: ${b.dob || ""} | %: ${b.percent || ""}`,
          `  Relationship: ${b.relationship || ""}`,
          `  SSN: ${b.ssn || ""}`
        );
      }
    };

    addBeneficiary("Primary #1", beneficiaries?.primary1);
    addBeneficiary("Primary #2", beneficiaries?.primary2);
    addBeneficiary("Contingent #1", beneficiaries?.contingent1);
    addBeneficiary("Contingent #2", beneficiaries?.contingent2);

    const fullSummary = summary.join("\n");

    // Send email notification to Seth
    const { execSync } = await import("child_process");

    const subject = `EZLife App: ${insured?.firstName || "New"} ${insured?.lastName || "Applicant"}`;

    const sendCmd = [
      "python3",
      "/home/shermiez/.hermes/skills/productivity/google-workspace/scripts/google_api.py",
      "gmail",
      "send",
      "--to", "seth@sjlagency.com",
      "--from", '"EZLife App <shermiez@sjlagency.com>"',
      "--subject", subject,
      "--body", `A new EZLife application was submitted.<br><br>${fullSummary.replace(/\n/g, "<br>")}`,
      "--html",
    ];

    try {
      execSync(sendCmd.join(" "), { timeout: 15000, encoding: "utf-8" });
      console.log("Email notification sent to Seth");
    } catch (emailErr) {
      console.error("Failed to send email notification:", emailErr);
    }

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully! Seth will be in touch shortly.",
    });
  } catch (error) {
    console.error("Error submitting application:", error);
    return NextResponse.json(
      { error: "Failed to submit. Please try again." },
      { status: 500 }
    );
  }
}