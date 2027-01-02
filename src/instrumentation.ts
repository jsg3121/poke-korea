export const register = async () => {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { preventErrorResponseCache } = await import(
      '~/modules/errorCacheControl.module'
    )
    preventErrorResponseCache()
  }
}
