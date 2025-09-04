import { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
}

export function Button({ className, variant = 'primary', ...props }: Props) {
  const base = 'inline-flex items-center justify-center rounded-md px-5 py-3 font-medium focus:outline-none focus-visible:ring-2'
  const variants: Record<typeof variant, string> = {
    primary: 'bg-teal text-offwhite hover:opacity-95 shadow-subtle focus-visible:ring-teal',
    secondary: 'border border-graphite/30 text-navy bg-offwhite hover:bg-offwhite/80',
    ghost: 'text-navy hover:bg-graphite/5'
  }
  return <button className={cn(base, variants[variant], className)} {...props} />
}
