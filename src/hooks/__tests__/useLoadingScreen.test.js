import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { renderHook, waitFor, act } from '@testing-library/react'
import useLoadingScreen from '../useLoadingScreen'

describe('useLoadingScreen', () => {
  beforeEach(() => {
    // Usar timers falsos para controlar el tiempo
    vi.useFakeTimers()
  })

  afterEach(() => {
    // Restaurar timers reales después de cada test
    vi.restoreAllMocks()
  })

  it('retorna true inicialmente (está cargando)', () => {
    const { result } = renderHook(() => useLoadingScreen())

    expect(result.current).toBe(true)
  })

  it('retorna false después del tiempo por defecto (3000ms)', () => {
    const { result } = renderHook(() => useLoadingScreen())

    // Inicialmente debe ser true
    expect(result.current).toBe(true)

    // Avanzar el tiempo 3000ms dentro de act
    act(() => {
      vi.advanceTimersByTime(3000)
    })

    // Ahora debe ser false
    expect(result.current).toBe(false)
  })

  it('respeta el parámetro de duración personalizado', () => {
    const { result } = renderHook(() => useLoadingScreen(1500))

    expect(result.current).toBe(true)

    // Avanzar solo 1000ms (no debería terminar aún)
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(result.current).toBe(true)

    // Avanzar otros 500ms (total 1500ms)
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(result.current).toBe(false)
  })

  it('sigue cargando si no ha pasado el tiempo completo', () => {
    const { result } = renderHook(() => useLoadingScreen(5000))

    expect(result.current).toBe(true)

    // Avanzar solo 2000ms
    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(result.current).toBe(true)

    // Avanzar otros 2000ms (total 4000ms, falta 1000ms)
    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(result.current).toBe(true)
  })

  it('limpia el timer cuando el componente se desmonta', () => {
    const { unmount } = renderHook(() => useLoadingScreen(3000))

    // Espiar clearTimeout
    const clearTimeoutSpy = vi.spyOn(global, 'clearTimeout')

    // Desmontar el hook
    unmount()

    // Verificar que se llamó clearTimeout
    expect(clearTimeoutSpy).toHaveBeenCalled()
  })
})
