import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      firstName,
      lastName,
      email,
      phone,
      age,
      state,
      lookingFor,
      coverageAmount,
      bestTime,
      message,
    } = body;

    if (!firstName || !lastName || !email || !phone || !state || !lookingFor) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Build a Zoho-friendly Lead Name
    const leadName = `${lookingFor} - ${firstName} ${lastName}`;

    // Call the Zoho API Python script
    const zohoArgs = {
      Last_Name: lastName,
      First_Name: firstName,
      Email: email,
      Phone: phone,
      Lead_Status: "New",
      Lead_Source: "ApplyForLife.com",
      Carrier: "", // can be filled by Seth
      Product_Type: lookingFor,
      Agent_Name: "Seth Legatowicz",
      Description: [
        `Age/DOB: ${age || "Not provided"}`,
        `State: ${state}`,
        `Coverage: ${coverageAmount || "Not sure"}`,
        `Best Time: ${bestTime || "Any"}`,
        message ? `Message: ${message}` : null,
      ]
        .filter(Boolean)
        .join("\n"),
    };

    const { execSync } = await import("child_process");
    const result = execSync(
      `python3 /home/shermiez/.hermes/scripts/zoho_api.py Leads create --json '${JSON.stringify(zohoArgs)}'`,
      {
        timeout: 15000,
        encoding: "utf-8",
      }
    );

    console.log("Zoho Lead created:", result.trim());

    return NextResponse.json({
      success: true,
      message: "Quote request submitted successfully",
    });
  } catch (error) {
    console.error("Error submitting quote:", error);
    return NextResponse.json(
      { error: "Failed to submit. Please try again." },
      { status: 500 }
    );
  }
}