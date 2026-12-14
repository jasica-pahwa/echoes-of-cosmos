// Keep each astronaut's saved game progress separate on this device.
export function getProgressKey(key, email) {
  const account = email?.trim().toLowerCase() || 'guest'
  return `${key}:${encodeURIComponent(account)}`
}
