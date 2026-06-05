import { NextRequest, NextResponse } from 'next/server'
import supabaseClient from './supabase'
import { getUserDetails } from './db'
import { AuthContext } from './interfaces'

export class AppError extends Error {
  status: number
  constructor(message: string, status = 200) {
    super(message)
    this.status = status
  }
}

export const verifyToken = async (token: string): Promise<string> => {
  const {
    data: { user },
    error,
  } = await supabaseClient.auth.getUser(token)

  if (error) {
    throw new Error(error.message)
  }
  if (!user) {
    throw new Error('User not found')
  }
  // this id is auth_id from db, not the app user id
  return user.id
}

export const requireAuth = async (req: NextRequest): Promise<AuthContext> => {
  const authorizationHeader = req.headers.get('authorization')

  if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
    throw new AppError('This endpoint requires a Bearer token', 401)
  }

  try {
    const token = authorizationHeader.split(' ')[1]
    const userAuthId = await verifyToken(token)
    const user_data = await getUserDetails(userAuthId)

    if (user_data instanceof Error) {
      throw user_data
    }

    return {
      user_role: user_data[0].role as string,
      user_id: user_data[0].id,
      auth_id: userAuthId,
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unauthorized'
    throw new AppError(`Unauthorized: ${message}`, 401)
  }
}

// Mirrors the legacy Express handlers that returned res.json({ message }) with a
// default 200 status for logical errors. Preserves response shapes the FE expects.
export const errorResponse = (error: unknown) => {
  if (error instanceof AppError) {
    return NextResponse.json({ message: error.message }, { status: error.status })
  }
  const message = error instanceof Error ? error.message : 'Something went wrong'
  return NextResponse.json({ message })
}
