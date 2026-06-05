import { NextRequest, NextResponse } from 'next/server'
import { saveData } from '@/lib/server/services/formData'
import { errorResponse } from '@/lib/server/auth'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = await saveData(body)
    return NextResponse.json(data)
  } catch (error) {
    return errorResponse(error)
  }
}
