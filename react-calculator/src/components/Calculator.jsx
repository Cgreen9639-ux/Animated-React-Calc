import React, { useState, useEffect, useRef } from 'react'

export default function Calculator() {
  const [value, setValue] = useState('')
  const displayRef = useRef(null)

  useEffect(() => {
    function handleKey(e) {
      const allowed = '0123456789+-*/.\r\n'
      if (allowed.includes(e.key)) {
        if (e.key === '\r' || e.key === '\n' || e.key === 'Enter') {
          handleCalculate()
        } else {
          setValue(prev => prev + e.key)
        }
      } else if (e.key === 'Backspace') {
        setValue(prev => prev.slice(0, -1))
      } else if (e.key === 'Escape') {
        setValue('')
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  function append(val) {
    // prevent multiple operators in a row
    if (/^[+\-*/]$/.test(val) && value === '') return
    setValue(prev => prev + val)
  }

  function clearAll() {
    setValue('')
  }

  function deleteChar() {
    setValue(prev => prev.slice(0, -1))
  }

  function handleCalculate() {
    try {
      // Very small safety: disallow letters
      if (/[a-zA-Z]/.test(value)) {
        setValue('Error')
        return
      }
      // eslint-disable-next-line no-eval
      const result = eval(value)
      setValue(String(result))
    } catch {
      setValue('Error')
    }
  }

  return (
    <div className="calculator" role="application" aria-label="Calculator">
      <input
        ref={displayRef}
        className="display"
        aria-label="display"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <div className="buttons" role="group" aria-label="calculator buttons">
        <button className="calc-btn" onClick={clearAll}>C</button>
        <button className="calc-btn" onClick={deleteChar}>DEL</button>
        <button className="calc-btn op" onClick={() => append('/')}>÷</button>
        <button className="calc-btn op" onClick={() => append('*')}>×</button>

        <button className="calc-btn" onClick={() => append('7')}>7</button>
        <button className="calc-btn" onClick={() => append('8')}>8</button>
        <button className="calc-btn" onClick={() => append('9')}>9</button>
        <button className="calc-btn op" onClick={() => append('-')}>−</button>

        <button className="calc-btn" onClick={() => append('4')}>4</button>
        <button className="calc-btn" onClick={() => append('5')}>5</button>
        <button className="calc-btn" onClick={() => append('6')}>6</button>
        <button className="calc-btn op" onClick={() => append('+')}>+</button>

        <button className="calc-btn" onClick={() => append('1')}>1</button>
        <button className="calc-btn" onClick={() => append('2')}>2</button>
        <button className="calc-btn" onClick={() => append('3')}>3</button>
        <button className="calc-btn equal op" onClick={handleCalculate}>=</button>

        <button className="calc-btn zero" onClick={() => append('0')}>0</button>
        <button className="calc-btn" onClick={() => append('.')}>.</button>
      </div>
    </div>
  )
}
