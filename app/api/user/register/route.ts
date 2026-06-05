import { NextRequest, NextResponse } from 'next/server'
import { registerUser } from '@/lib/server/services/user'
import { errorResponse } from '@/lib/server/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const userData = await registerUser(body)
    return NextResponse.json(userData)
  } catch (error) {
    return errorResponse(error)
  }
}
