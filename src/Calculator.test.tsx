import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import Calculator from './Calculator'

describe('Calculator', () => {
  test('shows 0 by default', () => {
    render(<Calculator />)
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  test('adds numbers via clicks', () => {
    render(<Calculator />)
    fireEvent.click(screen.getByText('1'))
    fireEvent.click(screen.getByText('+'))
    fireEvent.click(screen.getByText('2'))
    fireEvent.click(screen.getByText('='))
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  test('keyboard input works (Enter evaluates)', () => {
    render(<Calculator />)
    fireEvent.keyDown(window, { key: '4' })
    fireEvent.keyDown(window, { key: '+' })
    fireEvent.keyDown(window, { key: '5' })
    fireEvent.keyDown(window, { key: 'Enter' })
    expect(screen.getByText('9')).toBeInTheDocument()
  })

  test('C clears and backspace works', () => {
    render(<Calculator />)
    fireEvent.click(screen.getByText('7'))
    fireEvent.click(screen.getByText('C'))
    expect(screen.getByText('0')).toBeInTheDocument()

    fireEvent.click(screen.getByText('1'))
    fireEvent.click(screen.getByText('2'))
    fireEvent.click(screen.getByText('<-'))
    expect(screen.getByText('1')).toBeInTheDocument()
  })
})
