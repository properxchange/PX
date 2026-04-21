import * as React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'outline' | 'colored'
  color?: string
}

export function Badge({ className, variant = 'default', color, style, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        variant === 'default' && 'bg-surface-3 text-text-muted',
        variant === 'outline' && 'border border-border text-text-muted',
        variant === 'colored' && 'text-white',
        className
      )}
      style={variant === 'colored' && color ? { backgroundColor: color + '33', color, ...style } : style}
      {...props}
    />
  )
}
