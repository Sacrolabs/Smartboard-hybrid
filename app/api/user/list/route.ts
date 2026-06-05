import { NextRequest, NextResponse } from 'next/server'
import { listUser } from '@/lib/server/services/user'
import { requireAuth, errorResponse } from '@/lib/server/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  try {
    const auth = await requireAuth(req)
    const user_id = req.nextUrl.searchParams.get('user_id') ?? undefined
    const data = await listUser(auth.user_role, user_id)
    return NextResponse.json(data)
  } catch (error) {
    return errorResponse(error)
  }
}
