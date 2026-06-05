import { NextRequest, NextResponse } from 'next/server'
import { listPublicBoard } from '@/lib/server/services/boards'
import { errorResponse } from '@/lib/server/auth'

export const dynamic = 'force-dynamic'

export async function GET(
  _req: NextRequest,
  { params }: { params: { board_id: string } },
) {
  try {
    const data = await listPublicBoard(params.board_id)
    return NextResponse.json(data)
  } catch (error) {
    return errorResponse(error)
  }
}
