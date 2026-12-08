export interface GameProps {
  onFinish: (score: number, detail?: string, stats?: Record<string, number>) => void
}
