import React, { useEffect, useState } from 'react'

const BUTTONS: string[] = [
  'C', '<-', '/', '*',
  '7', '8', '9', '-',
  '4', '5', '6', '+',
  '1', '2', '3', '=',
  '0', '.', '(', ')'
]

function safeEvaluate(expr: string): string {
  try {
    if (!/^[0-9+\-*/().\s]+$/.test(expr)) return 'Error'
    // eslint-disable-next-line no-new-func
    const res = Function(`"use strict"; return (${expr})`)()
    if (res === Infinity || Number.isNaN(res)) return 'Error'
    return String(res)
  } catch {
    return 'Error'
  }
}

export default function Calculator(): JSX.Element {
  const [expr, setExpr] = useState<string>('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const key = e.key
      if ((/^[0-9+\-*/().]$/).test(key)) {
        setExpr((s) => s + key)
      } else if (key === 'Enter') {
        setExpr((s) => {
          const r = safeEvaluate(s || '0')
          return r === 'Error' ? 'Error' : r
        })
      } else if (key === 'Backspace') {
        setExpr((s) => s.slice(0, -1))
      } else if (key === 'Escape') {
        setExpr('')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const onClick = (b: string) => {
    if (b === 'C') return setExpr('')
    if (b === '<-') return setExpr((s) => s.slice(0, -1))
    if (b === '=') {
      setExpr((s) => {
        const r = safeEvaluate(s || '0')
        return r === 'Error' ? 'Error' : r
      })
      return
    }
    setExpr((s) => s + b)
  }

  return (
    <div className="calculator">
      <div className="display" data-value={expr}>{expr || '0'}</div>
      <div className="grid">
        {BUTTONS.map((b) => (
          <button
            key={b}
            className={`btn ${b === '=' ? 'eq' : ''}`}
            onClick={() => onClick(b)}
          >
            {b}
          </button>
        ))}
      </div>
    </div>
  )
}
