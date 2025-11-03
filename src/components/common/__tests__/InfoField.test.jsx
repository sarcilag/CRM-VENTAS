import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Mail } from 'lucide-react'
import InfoField from '../InfoField'

describe('InfoField', () => {
  it('renderiza el label y value correctamente', () => {
    render(
      <InfoField 
        icon={Mail} 
        label="Email" 
        value="juan@example.com" 
      />
    )
    
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('juan@example.com')).toBeInTheDocument()
  })

  it('aplica el tamaño por defecto (md)', () => {
    const { container } = render(
      <InfoField 
        icon={Mail} 
        label="Email" 
        value="test@test.com" 
      />
    )
    
    const wrapper = container.querySelector('.p-4')
    expect(wrapper).toBeInTheDocument()
  })

  it('aplica el tamaño pequeño cuando se especifica', () => {
    const { container } = render(
      <InfoField 
        icon={Mail} 
        label="Email" 
        value="test@test.com" 
        size="sm"
      />
    )
    
    const wrapper = container.querySelector('.p-3')
    expect(wrapper).toBeInTheDocument()
  })

  it('renderiza el icono correctamente', () => {
    const { container } = render(
      <InfoField 
        icon={Mail} 
        label="Email" 
        value="test@test.com" 
      />
    )
    
    // Lucide-react renderiza un SVG
    const svg = container.querySelector('svg')
    expect(svg).toBeInTheDocument()
  })

  it('el value tiene clase truncate para textos largos', () => {
    render(
      <InfoField 
        icon={Mail} 
        label="Email" 
        value="usuario.con.email.muy.largo@ejemplo.com" 
      />
    )
    
    const valueElement = screen.getByText('usuario.con.email.muy.largo@ejemplo.com')
    expect(valueElement).toHaveClass('truncate')
  })
})
