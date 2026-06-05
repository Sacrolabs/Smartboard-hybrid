export const embeddablePaths = ['board']

export const embeddedPageFlag = (pathname: string) =>
  embeddablePaths.includes(pathname.split('/')[1])
