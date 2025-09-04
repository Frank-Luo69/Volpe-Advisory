import { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type Props = HTMLAttributes<HTMLSpanElement> & { variant?: 'default' | 'secondary' }

export function Badge({ className, variant = 'default', ...props }: Props) {
  const base = 'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium'
  const style =
    variant === 'default'
      ? 'bg-copper/10 text-copper'
      : 'bg-graphite/10 text-graphite'
  return <span className={cn(base, style, className)} {...props} />
}
