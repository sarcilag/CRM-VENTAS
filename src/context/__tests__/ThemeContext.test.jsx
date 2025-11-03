import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { renderHook, act } from '@testing-library/react'
import { ThemeProvider, useTheme } from '../ThemeContext'

// Mock de localStorage
const localStorageMock = (() => {
  let store = {}
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => { store[key] = value },
    clear: () => { store = {} }
  }
})()

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
})

// Mock de matchMedia
Object.defineProperty(window, 'matchMedia', {
  value: vi.fn(() => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn()
  }))
})

describe('ThemeContext', () => {
  beforeEach(() => {
    // Limpiar localStorage antes de cada test
    localStorageMock.clear()
    // Limpiar clase dark del documento
    document.documentElement.classList.remove('dark')
  })

  it('proporciona el valor inicial de isDark como false por defecto', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ThemeProvider
    })

    expect(result.current.isDark).toBe(false)
  })

  it('cambia el tema cuando se llama toggleTheme', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ThemeProvider
    })

    // Estado inicial
    expect(result.current.isDark).toBe(false)

    // Cambiar a dark
    act(() => {
      result.current.toggleTheme()
    })

    expect(result.current.isDark).toBe(true)

    // Cambiar de vuelta a light
    act(() => {
      result.current.toggleTheme()
    })

    expect(result.current.isDark).toBe(false)
  })

  it('lanza error cuando useTheme se usa fuera del ThemeProvider', () => {
    // Necesitamos suprimir el error en consola para el test
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})

    expect(() => {
      renderHook(() => useTheme())
    }).toThrow('useTheme debe usarse dentro de ThemeProvider')

    spy.mockRestore()
  })

  it('renderiza children correctamente', () => {
    render(
      <ThemeProvider>
        <div>Test Content</div>
      </ThemeProvider>
    )

    expect(screen.getByText('Test Content')).toBeInTheDocument()
  })

  it('guarda el tema en localStorage cuando cambia', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ThemeProvider
    })

    // Cambiar a dark
    act(() => {
      result.current.toggleTheme()
    })

    expect(localStorage.getItem('theme')).toBe('dark')

    // Cambiar a light
    act(() => {
      result.current.toggleTheme()
    })

    expect(localStorage.getItem('theme')).toBe('light')
  })
})
