import bcrypt from 'bcryptjs'

const saltRounds = 7

export const hashPassword = async (password: string) => {
  const salt = await bcrypt.genSalt(saltRounds)
  const hash = await bcrypt.hash(password, salt)
  return hash
}

export const comparePassword = async (
  plainPassword: string,
  hashedPassword: string,
) => {
  const isMatch = await bcrypt.compare(plainPassword.toString(), hashedPassword)
  return isMatch
}
