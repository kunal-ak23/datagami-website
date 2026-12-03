import { ReactNode } from 'react'

// Content is always visible, so pages never look blank while scrolling.
export function StaggerChildren({
  children,
  className,
}: {
  children: ReactNode
  className?: string
  staggerDelay?: number
}) {
  return <div className={className}>{children}</div>
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>
}
