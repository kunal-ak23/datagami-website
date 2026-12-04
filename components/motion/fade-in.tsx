import { ReactNode } from 'react'

interface FadeInProps {
  children: ReactNode
  delay?: number
  duration?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  className?: string
}

// Content is always visible, so pages never look blank while scrolling.
export function FadeIn({ children, className }: FadeInProps) {
  return <div className={className}>{children}</div>
}
