import { cn } from '@/lib/utils'
import type { ComponentProps } from 'react'

export function Kbd({ className, ...props }: ComponentProps<'kbd'>) {
  return <kbd className={cn('rounded border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground', className)} {...props} />
}
