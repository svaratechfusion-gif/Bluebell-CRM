import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  glass?: boolean
}

export function Card({ children, className, hover = false, glass = false }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border bg-white',
        glass && 'glassmorphism bg-white/10',
        hover && 'transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:border-accent/30',
        !glass && 'border-slate-200 shadow-sm',
        className
      )}
    >
      {children}
    </div>
  )
}
