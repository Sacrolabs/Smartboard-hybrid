import { NextRequest, NextResponse } from 'next/server'
import { updateBoard } from '@/lib/server/services/boards'
import { requireAuth, errorResponse } from '@/lib/server/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function PATCH(req: NextRequest) {
  try {
    const auth = await requireAuth(req)
    const body = await req.json()
    const data = await updateBoard({
      board_id: body.board_id,
      shipped: body.shipped,
      title: body.title,
      user_role: auth.user_role,
      can_create_form: body.can_create_form,
      order_id: body.order_id,
      redirect_url: body.redirect_url,
    })
    return NextResponse.json(data)
  } catch (error) {
    return errorResponse(error)
  }
}
