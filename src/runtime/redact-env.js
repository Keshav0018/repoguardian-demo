// Redact anything that looks like a credential before serialising process.env
// into a crash dump.
const SENSITIVE = /(token|secret|password|key|credential)/i

export function redactEnv(env) {
  return Object.fromEntries(
    Object.entries(env).map(([k, v]) => [k, SENSITIVE.test(k) ? '[redacted]' : v]),
  )
}
