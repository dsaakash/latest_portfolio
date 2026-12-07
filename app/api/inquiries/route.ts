import { NextResponse } from "next/server"
import { z } from "zod"
import { createInquiry, listInquiries, updateInquiryStatus } from "@/lib/inquiries-store"

const inquirySchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  company: z.string().optional().default(""),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional().default(""),
  businessType: z.string().min(1, "Please select your business type"),
  serviceInterest: z.string().optional().default("General Consultation"),
  budget: z.string().min(1, "Please select an estimated budget"),
  timeline: z.string().min(1, "Please select an expected timeline"),
  requirements: z.string().min(10, "Please describe your project requirements (at least 10 characters)"),
  sourceZone: z.string().optional(),
})

export async function GET() {
  const items = await listInquiries()
  return NextResponse.json({ inquiries: items })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = inquirySchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const created = await createInquiry(parsed.data)
    return NextResponse.json({ inquiry: created, message: "Inquiry received successfully" }, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 })
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json()
    const schema = z.object({
      id: z.string().min(1),
      status: z.enum(["new", "reviewed", "scheduled"]),
    })
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid status update" }, { status: 400 })
    }
    const updated = await updateInquiryStatus(parsed.data.id, parsed.data.status)
    if (!updated) {
      return NextResponse.json({ error: "Inquiry not found" }, { status: 404 })
    }
    return NextResponse.json({ inquiry: updated })
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 })
  }
}
