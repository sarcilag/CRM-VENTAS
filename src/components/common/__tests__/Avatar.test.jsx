import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Avatar from '../Avatar'

describe('Avatar', () => {
  it('renderiza las iniciales correctamente', () => {
    render(<Avatar firstName="Juan" lastName="Pérez" />)

    const avatar = screen.getByText('JP')
    expect(avatar).toBeInTheDocument()
  })

  it('aplica el tamaño por defecto (md)', () => {
    const { container } = render(<Avatar firstName="María" lastName="García" />)

    const avatarDiv = container.firstChild
    expect(avatarDiv).toHaveClass('w-16', 'h-16')
  })

  it('aplica el tamaño pequeño cuando se especifica', () => {
    const { container } = render(<Avatar firstName="Ana" lastName="López" size="sm" />)

    const avatarDiv = container.firstChild
    expect(avatarDiv).toHaveClass('w-12', 'h-12')
  })

  it('aplica el acento vermilion por defecto', () => {
    const { container } = render(<Avatar firstName="Carlos" lastName="Ruiz" />)

    const avatarDiv = container.firstChild
    expect(avatarDiv).toHaveClass('bg-vermilion')
  })

  it('aplica el color emerald cuando se especifica emerald o green', () => {
    const { container } = render(<Avatar firstName="Luis" lastName="Martínez" color="green" />)

    const avatarDiv = container.firstChild
    expect(avatarDiv).toHaveClass('bg-signal-emerald')
  })
})
