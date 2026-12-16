import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'
import { ThemeContext } from './ThemeContext'
import type { Theme } from './ThemeContext'

type ThemeProviderProps = {
  children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>('light')
  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () =>
        setTheme((currentTheme) =>
          currentTheme === 'light' ? 'dark' : 'light',
        ),
    }),
    [theme],
  )

  return (
    <ThemeContext.Provider value={value}>
      <div className={`app-shell theme-${theme}`} data-theme={theme}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
}
