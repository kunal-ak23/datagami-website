'use client'

import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'

export function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const isDark = stored === 'dark' || (!stored && prefersDark)
    setDark(isDark)
    document.documentElement.classList.toggle('dark', isDark)

    const syncTheme = () => setDark(document.documentElement.classList.contains('dark'))
    window.addEventListener('datagami-theme-change', syncTheme)
    return () => window.removeEventListener('datagami-theme-change', syncTheme)
  }, [])

  function toggle() {
    const newDark = !document.documentElement.classList.contains('dark')
    setDark(newDark)
    document.documentElement.classList.toggle('dark', newDark)
    localStorage.setItem('theme', newDark ? 'dark' : 'light')
    window.dispatchEvent(new Event('datagami-theme-change'))
  }

  return (
    <button
      onClick={toggle}
      className="p-2 rounded-lg hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-800 transition-colors cursor-pointer"
      aria-label="Toggle theme"
    >
      {dark ? <Sun className="size-5 text-brand" /> : <Moon className="size-5 text-dark" />}
    </button>
  )
}
