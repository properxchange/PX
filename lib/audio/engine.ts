'use client'

export type NoiseType = 'white' | 'pink' | 'brown'

class BinauralBeatEngine {
  private ctx: AudioContext | null = null
  private leftOsc: OscillatorNode | null = null
  private rightOsc: OscillatorNode | null = null
  private masterGain: GainNode | null = null
  private leftPanner: StereoPannerNode | null = null
  private rightPanner: StereoPannerNode | null = null
  private noiseSource: AudioBufferSourceNode | null = null
  private noiseGain: GainNode | null = null
  private _isPlaying = false

  private ensureContext() {
    if (!this.ctx) {
      this.ctx = new AudioContext()
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume()
    }
    return this.ctx
  }

  play(baseFreq: number, beatFreq: number, volume = 0.7) {
    this.stop()
    const ctx = this.ensureContext()

    this.masterGain = ctx.createGain()
    this.masterGain.gain.value = volume
    this.masterGain.connect(ctx.destination)

    // Left ear: base frequency
    this.leftPanner = ctx.createStereoPanner()
    this.leftPanner.pan.value = -1
    this.leftOsc = ctx.createOscillator()
    this.leftOsc.type = 'sine'
    this.leftOsc.frequency.value = baseFreq
    this.leftOsc.connect(this.leftPanner)
    this.leftPanner.connect(this.masterGain)
    this.leftOsc.start()

    // Right ear: base + beat frequency
    this.rightPanner = ctx.createStereoPanner()
    this.rightPanner.pan.value = 1
    this.rightOsc = ctx.createOscillator()
    this.rightOsc.type = 'sine'
    this.rightOsc.frequency.value = baseFreq + beatFreq
    this.rightOsc.connect(this.rightPanner)
    this.rightPanner.connect(this.masterGain)
    this.rightOsc.start()

    this._isPlaying = true
  }

  stop() {
    try {
      this.leftOsc?.stop()
      this.rightOsc?.stop()
    } catch {}
    this.leftOsc = null
    this.rightOsc = null
    this.leftPanner = null
    this.rightPanner = null
    this.masterGain?.disconnect()
    this.masterGain = null
    this._isPlaying = false
  }

  setVolume(volume: number) {
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(volume, this.ctx!.currentTime, 0.05)
    }
  }

  setFrequency(baseFreq: number, beatFreq: number) {
    if (this.leftOsc) this.leftOsc.frequency.setTargetAtTime(baseFreq, this.ctx!.currentTime, 0.1)
    if (this.rightOsc) this.rightOsc.frequency.setTargetAtTime(baseFreq + beatFreq, this.ctx!.currentTime, 0.1)
  }

  // Procedural noise generation via Web Audio API
  playNoise(type: NoiseType, volume = 0.3) {
    this.stopNoise()
    const ctx = this.ensureContext()

    const bufferSize = ctx.sampleRate * 2
    const buffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate)

    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel)
      if (type === 'white') {
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1
        }
      } else if (type === 'pink') {
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1
          b0 = 0.99886 * b0 + white * 0.0555179
          b1 = 0.99332 * b1 + white * 0.0750759
          b2 = 0.96900 * b2 + white * 0.1538520
          b3 = 0.86650 * b3 + white * 0.3104856
          b4 = 0.55000 * b4 + white * 0.5329522
          b5 = -0.7616 * b5 - white * 0.0168980
          data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11
          b6 = white * 0.115926
        }
      } else {
        // Brown noise
        let lastOut = 0
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1
          data[i] = (lastOut + 0.02 * white) / 1.02
          lastOut = data[i]
          data[i] *= 3.5
        }
      }
    }

    this.noiseGain = ctx.createGain()
    this.noiseGain.gain.value = volume

    this.noiseSource = ctx.createBufferSource()
    this.noiseSource.buffer = buffer
    this.noiseSource.loop = true
    this.noiseSource.connect(this.noiseGain)
    this.noiseGain.connect(ctx.destination)
    this.noiseSource.start()
  }

  stopNoise() {
    try {
      this.noiseSource?.stop()
    } catch {}
    this.noiseSource = null
    this.noiseGain?.disconnect()
    this.noiseGain = null
  }

  setNoiseVolume(volume: number) {
    if (this.noiseGain && this.ctx) {
      this.noiseGain.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.05)
    }
  }

  isPlaying() {
    return this._isPlaying
  }

  destroy() {
    this.stop()
    this.stopNoise()
    this.ctx?.close()
    this.ctx = null
  }
}

// Singleton — one engine per browser tab
let engineInstance: BinauralBeatEngine | null = null

export function getAudioEngine(): BinauralBeatEngine {
  if (!engineInstance) {
    engineInstance = new BinauralBeatEngine()
  }
  return engineInstance
}
