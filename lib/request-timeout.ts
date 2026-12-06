/** A request deadline that also works in browsers without AbortSignal.timeout. */
export function createRequestTimeout(milliseconds: number) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), milliseconds)

  return {
    signal: controller.signal,
    clear: () => clearTimeout(timer),
  }
}
