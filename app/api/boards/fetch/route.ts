import { NextRequest, NextResponse } from 'next/server'
import { listBoards } from '@/lib/server/services/boards'
import { requireAuth, errorResponse } from '@/lib/server/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  try {
    const auth = await requireAuth(req)
    const sp = req.nextUrl.searchParams
    const like = sp.get('like') ?? undefined
    const limit = sp.get('limit') ? parseInt(sp.get('limit') as string, 10) : undefined
    const offset = sp.get('offset')
      ? parseInt(sp.get('offset') as string, 10)
      : undefined

    const data = await listBoards({
      user_id: auth.user_id,
      user_role: auth.user_role,
      like,
      limit,
      offset,
    })
    return NextResponse.json(data)
  } catch (error) {
    return errorResponse(error)
  }
}
