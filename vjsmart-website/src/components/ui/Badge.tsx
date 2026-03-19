import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'tech' | 'status' | 'category'
  color?: 'blue' | 'teal' | 'gold' | 'green' | 'red' | 'indigo'
  className?: string
}

const colorMap = {
  blue: 'bg-blue-100 text-blue-700 border-blue-200',
  teal: 'bg-teal-100 text-teal-700 border-teal-200',
  gold: 'bg-amber-100 text-amber-700 border-amber-200',
  green: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  red: 'bg-red-100 text-red-700 border-red-200',
  indigo: 'bg-indigo-100 text-indigo-700 border-indigo-200',
}

export function Badge({ children, variant = 'default', color = 'blue', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium',
        colorMap[color],
        variant === 'status' && 'uppercase tracking-wider text-[11px]',
        className
      )}
    >
      {children}
    </span>
  )
}
