import { ServerResponse } from 'node:http'

const ERROR_CACHE_CONTROL =
  'private, no-cache, no-store, max-age=0, must-revalidate'

/**
 * 5xx 응답의 Cache-Control을 캐시 금지 값으로 바꾼다.
 *
 * @remarks
 * `next.config.js`의 `headers()`는 렌더링 전에 경로만 보고 적용되어 상태 코드로 나눌 수 없다.
 */
export const preventErrorResponseCache = (): void => {
  const originalWriteHead = ServerResponse.prototype.writeHead

  ServerResponse.prototype.writeHead = function (
    this: ServerResponse,
    ...args: Parameters<typeof originalWriteHead>
  ) {
    const [statusCode] = args
    if (statusCode >= 500 && !this.headersSent) {
      this.setHeader('Cache-Control', ERROR_CACHE_CONTROL)
    }
    return originalWriteHead.apply(this, args)
  } as typeof originalWriteHead
}
