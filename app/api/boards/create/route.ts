import { NextRequest, NextResponse } from 'next/server'
import { createBoards } from '@/lib/server/services/boards'
import { requireAuth, errorResponse } from '@/lib/server/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAuth(req)
    const body = await req.json()
    const data = await createBoards({
      domain: body.domain,
      quantity: body.quantity,
      user_role: auth.user_role,
    })
    return NextResponse.json(data)
  } catch (error) {
    return errorResponse(error)
  }
}
