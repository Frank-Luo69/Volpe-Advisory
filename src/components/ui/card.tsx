import { PropsWithChildren } from 'react'
import { cn } from '@/lib/utils'

export function Card({ className, children }: PropsWithChildren<{ className?: string }>) {
  return <div className={cn('va-card', className)}>{children}</div>
}

export function CardHeader({ className, children }: PropsWithChildren<{ className?: string }>) {
  return <div className={cn('p-6 border-b border-graphite/10', className)}>{children}</div>
}

export function CardContent({ className, children }: PropsWithChildren<{ className?: string }>) {
  return <div className={cn('p-6', className)}>{children}</div>
}
