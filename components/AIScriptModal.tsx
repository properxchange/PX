'use client'

import { useState } from 'react'
import { Sparkles, Copy, Check } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { CATEGORY_LABELS } from '@/lib/utils'
import type { Track } from '@/types'

interface AIScriptModalProps {
  track: Track
}

export function AIScriptModal({ track }: AIScriptModalProps) {
  const [script, setScript] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const generate = async () => {
    setLoading(true)
    setError(null)
    setScript('')

    try {
      const res = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          trackTitle: track.title,
          category: CATEGORY_LABELS[track.category],
          frequencyBand: track.preset.name,
          benefits: track.preset.benefits,
          durationMinutes: track.durationMinutes,
        }),
      })

      if (!res.ok) throw new Error('Failed to generate script')
      if (!res.body) throw new Error('No response body')

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let full = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value)
        const lines = chunk.split('\n')
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6)
            if (data === '[DONE]') break
            try {
              const parsed = JSON.parse(data)
              const text = parsed.delta ?? ''
              full += text
              setScript(full)
            } catch {}
          }
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(script)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-1.5">
          <Sparkles size={14} className="text-primary" />
          AI Script
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>AI Meditation Script</DialogTitle>
          <DialogDescription>
            A Claude-generated guided script tailored to "{track.title}" — ready to use or read aloud.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-4 mt-2">
          {!script && !loading && (
            <div className="text-center py-10 space-y-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Sparkles size={22} className="text-primary" />
              </div>
              <p className="text-sm text-text-muted">
                Generate a personalized guided meditation script for your{' '}
                <span className="text-text font-medium">{track.title}</span> session.
              </p>
              <Button onClick={generate} className="mt-2">
                Generate Script
              </Button>
            </div>
          )}

          {loading && !script && (
            <div className="flex items-center gap-3 py-8 justify-center">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full bg-primary animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
              <span className="text-sm text-text-muted">Crafting your script…</span>
            </div>
          )}

          {script && (
            <div className="relative">
              <pre className="whitespace-pre-wrap text-sm text-text leading-relaxed font-sans bg-surface-2 rounded-xl p-4 border border-border">
                {script}
                {loading && <span className="inline-block w-0.5 h-4 bg-primary ml-0.5 animate-pulse" />}
              </pre>
            </div>
          )}

          {error && (
            <div className="text-sm text-red-400 bg-red-900/20 border border-red-800/40 rounded-xl p-3">
              {error}
            </div>
          )}
        </div>

        {script && !loading && (
          <div className="flex justify-between items-center pt-4 border-t border-border mt-4">
            <Button variant="outline" size="sm" onClick={generate}>
              Regenerate
            </Button>
            <Button size="sm" onClick={copyToClipboard} className="gap-1.5">
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied!' : 'Copy Script'}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
