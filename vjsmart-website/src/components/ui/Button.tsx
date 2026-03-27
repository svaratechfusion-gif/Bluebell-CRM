import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'cta' | 'whatsapp' | 'outline'
type Size = 'sm' | 'md' | 'lg' | 'xl'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  asChild?: boolean
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-accent text-white hover:bg-blue-700 shadow-sm hover:shadow-md',
  secondary: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
  ghost: 'text-accent hover:bg-blue-50',
  cta: 'gradient-cta text-white shadow-lg hover:shadow-xl hover:brightness-110',
  whatsapp: 'bg-[#25D366] text-white hover:bg-[#20bd5a] shadow-sm',
  outline: 'border-2 border-white text-white hover:bg-white hover:text-primary',
}

const sizeStyles: Record<Size, string> = {
  sm: 'h-8 px-4 text-sm',
  md: 'h-10 px-6 text-sm',
  lg: 'h-12 px-8 text-base',
  xl: 'h-14 px-10 text-lg',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
export { Button }
export type { ButtonProps }
