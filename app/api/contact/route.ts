import { NextResponse } from "next/server";
import { z } from "zod";

// Define the validation schema for lead capture
const contactSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Validate the request body
    const result = contactSchema.safeParse(body);
    
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.issues[0].message },
        { status: 400 }
      );
    }

    const { email } = result.data;

    // TODO: In a real production app, you would:
    // 1. Save to a database (e.g., Prisma/Supabase)
    // 2. Send an email notification (e.g., Resend)
    
    console.log(`New lead captured: ${email}`);

    // Simulate database/email latency
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json(
      { message: "Lead captured successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
