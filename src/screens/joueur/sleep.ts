import type { SleepLog } from '../../store/types'

export function sleepHours(l: SleepLog): number {
  const [bh, bm] = l.bedtime.split(':').map(Number)
  const [wh, wm] = l.wake.split(':').map(Number)
  let mins = wh * 60 + wm - (bh * 60 + bm)
  if (mins <= 0) mins += 24 * 60
  return mins / 60
}
