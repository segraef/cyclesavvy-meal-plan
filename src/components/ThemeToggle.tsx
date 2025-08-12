import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Sun, Moon } from '@phosphor-icons/react'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  // Ensure the HTML element has the correct class so CSS variables switch
  useEffect(() => {
    if (!mounted) return
    const root = document.documentElement
    const body = document.body
    if (resolvedTheme === 'dark') {
      root.classList.add('dark')
      root.classList.add('dark-theme')
      body.classList.add('dark')
      body.classList.add('dark-theme')
    } else {
      root.classList.remove('dark')
      root.classList.remove('dark-theme')
      body.classList.remove('dark')
      body.classList.remove('dark-theme')
    }
  }, [resolvedTheme, mounted])

  if (!mounted) return null

  const isDark = resolvedTheme === 'dark'
  const toggle = () => setTheme(isDark ? 'light' : 'dark')

  return (
    <Button
      variant="outline"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="flex items-center gap-2"
    >
      {isDark ? (
        <Sun className="w-4 h-4" />
      ) : (
        <Moon className="w-4 h-4" />
      )}
      <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
    </Button>
  )
}
