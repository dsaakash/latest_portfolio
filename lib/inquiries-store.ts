import { promises as fs } from "fs"
import path from "path"

export interface InquiryRecord {
  id: string
  name: string
  company: string
  email: string
  phone: string
  businessType: string
  serviceInterest: string
  budget: string
  timeline: string
  requirements: string
  sourceZone?: string
  status: "new" | "reviewed" | "scheduled"
  createdAt: string
}

const DATA_DIR = path.join(process.cwd(), ".data")
const DATA_FILE = path.join(DATA_DIR, "inquiries.json")

let memoryFallback: InquiryRecord[] = []

async function ensureStore(): Promise<InquiryRecord[]> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
    const raw = await fs.readFile(DATA_FILE, "utf8")
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) {
      memoryFallback = parsed
      return parsed
    }
    return []
  } catch {
    return memoryFallback
  }
}

async function saveStore(records: InquiryRecord[]): Promise<void> {
  memoryFallback = records
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
    await fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2), "utf8")
  } catch {
    // Fallback to in-memory if filesystem is read-only
  }
}

export async function listInquiries(): Promise<InquiryRecord[]> {
  const records = await ensureStore()
  return [...records].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function createInquiry(
  input: Omit<InquiryRecord, "id" | "status" | "createdAt">
): Promise<InquiryRecord> {
  const records = await ensureStore()
  const record: InquiryRecord = {
    ...input,
    id: `inq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    status: "new",
    createdAt: new Date().toISOString(),
  }
  records.unshift(record)
  await saveStore(records)
  return record
}

export async function updateInquiryStatus(
  id: string,
  status: InquiryRecord["status"]
): Promise<InquiryRecord | null> {
  const records = await ensureStore()
  const idx = records.findIndex((r) => r.id === id)
  if (idx === -1) return null
  records[idx] = { ...records[idx], status }
  await saveStore(records)
  return records[idx]
}
