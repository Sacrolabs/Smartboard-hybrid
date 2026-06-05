import { NextRequest, NextResponse } from 'next/server'
import { updateConfiguration } from '@/lib/server/services/formConfig'
import { requireAuth, errorResponse } from '@/lib/server/auth'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAuth(req)
    const body = await req.json()
    const data = await updateConfiguration({ ...body, user_role: auth.user_role })
    return NextResponse.json(data)
  } catch (error) {
    return errorResponse(error)
  }
}
