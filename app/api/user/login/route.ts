import { NextRequest, NextResponse } from 'next/server'
import { loginUser } from '@/lib/server/services/user'
import { errorResponse } from '@/lib/server/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = await loginUser(body)
    return NextResponse.json(data)
  } catch (error) {
    return errorResponse(error)
  }
}
