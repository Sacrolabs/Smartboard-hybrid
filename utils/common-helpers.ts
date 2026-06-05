export const capitalizeFirstLetter = (string: string) => {
  return string.charAt(0).toUpperCase() + string.slice(1)
}

export const getTwoCharacters = (name: string): string => {
  const nameArray = name.split(' ')
  const firstName = nameArray[0]
  const lastName = nameArray.length > 1 ? nameArray[nameArray.length - 1] : ''
  return `${firstName.charAt(0)}${lastName.charAt(0)}`
}

export const getAvatarName = (name: string): string => {
  const nameArray = name.split(' ')
  const firstName = nameArray[0]
  const lastName = nameArray.length > 1 ? nameArray[nameArray.length - 1] : ''
  return `${firstName.charAt(0)}${lastName.charAt(0)}`
}
