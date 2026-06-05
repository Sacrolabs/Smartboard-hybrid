import { NextRequest, NextResponse } from 'next/server'
import { listData } from '@/lib/server/services/formData'
import { requireAuth, errorResponse } from '@/lib/server/auth'

export const dynamic = 'force-dynamic'

export async function GET(
  req: NextRequest,
  { params }: { params: { form_id: string; data_id?: string[] } },
) {
  try {
    await requireAuth(req)
    const dataId = params.data_id?.[0]
    const data = await listData(params.form_id, dataId)
    return NextResponse.json(data)
  } catch (error) {
    return errorResponse(error)
  }
}
