import { NextRequest, NextResponse } from 'next/server'
import { fetchFormConfigByBoardId } from '@/lib/server/services/formConfig'
import { errorResponse } from '@/lib/server/auth'

export const dynamic = 'force-dynamic'

export async function GET(
  _req: NextRequest,
  { params }: { params: { board_id: string } },
) {
  try {
    const data = await fetchFormConfigByBoardId(params.board_id)
    return NextResponse.json(data)
  } catch (error) {
    return errorResponse(error)
  }
}
