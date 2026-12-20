import { useCallback, useEffect, useRef, useState } from 'react'

function playGentleChord(ctx: AudioContext, freqs: number[]) {
  const now = ctx.currentTime
  freqs.forEach((f) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(f, now)
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.022, now + 0.6)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.1)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 3.2)
  })
}

export function useAmbientAudio() {
  const ctxRef = useRef<AudioContext | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const [playing, setPlaying] = useState(false)
  const playingRef = useRef(false)

  const stop = useCallback(() => {
    playingRef.current = false
    setPlaying(false)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const start = useCallback(() => {
    try {
      const Win = window as unknown as {
        AudioContext?: typeof AudioContext
        webkitAudioContext?: typeof AudioContext
      }
      const AC = Win.AudioContext ?? Win.webkitAudioContext
      if (!AC) return
      const ctx = (ctxRef.current ??= new AC())
      if (ctx.state === 'suspended') void ctx.resume()
      if (playingRef.current) return

      const chords = [
        [261.63, 329.63, 392.0],
        [220.0, 261.63, 329.63],
        [174.61, 220.0, 261.63],
        [196.0, 246.94, 293.66],
      ]
      let step = 0
      playGentleChord(ctx, chords[step])
      intervalRef.current = setInterval(() => {
        if (!ctxRef.current || !playingRef.current) return
        step = (step + 1) % chords.length
        playGentleChord(ctxRef.current, chords[step])
      }, 3400)

      playingRef.current = true
      setPlaying(true)
    } catch (err) {
      console.error('Audio start skipped:', err)
    }
  }, [])

  const toggle = useCallback(() => {
    if (playingRef.current) stop()
    else start()
  }, [start, stop])

  useEffect(() => () => stop(), [stop])

  return { playing, start, stop, toggle }
}
