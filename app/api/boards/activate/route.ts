import { NextRequest, NextResponse } from 'next/server'
import { activateBoard } from '@/lib/server/services/boards'
import { requireAuth, errorResponse } from '@/lib/server/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAuth(req)
    const body = await req.json()
    const data = await activateBoard({
      user_id: auth.user_id,
      board_id: body.board_id,
      activation_code: body.activation_code,
    })
    return NextResponse.json(data)
  } catch (error) {
    return errorResponse(error)
  }
}
