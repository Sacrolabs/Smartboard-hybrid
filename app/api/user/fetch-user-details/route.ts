import { NextRequest, NextResponse } from 'next/server'
import { fetchUserDetails } from '@/lib/server/services/user'
import { requireAuth, errorResponse } from '@/lib/server/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  try {
    const auth = await requireAuth(req)
    const user = await fetchUserDetails(auth.auth_id)
    return NextResponse.json(user)
  } catch (error) {
    return errorResponse(error)
  }
}
