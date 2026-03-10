import { useState } from 'react'
import './Calculator.css'

const buttons = [
  ['AC', '+/-', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
]

export default function Calculator() {
  const [display, setDisplay] = useState('0')
  const [prevValue, setPrevValue] = useState(null)
  const [operator, setOperator] = useState(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b
      case '−': return a - b
      case '×': return a * b
      case '÷': return b !== 0 ? a / b : 'Error'
      default: return b
    }
  }

  const formatDisplay = (value) => {
    if (value === 'Error') return 'Error'
    const num = parseFloat(value)
    if (isNaN(num)) return '0'
    const str = num.toString()
    if (str.length > 10) return parseFloat(num.toPrecision(9)).toString()
    return str
  }

  const handleNumber = (digit) => {
    if (waitingForOperand) {
      setDisplay(digit === '.' ? '0.' : digit)
      setWaitingForOperand(false)
    } else {
      if (digit === '.' && display.includes('.')) return
      const newDisplay = display === '0' && digit !== '.' ? digit : display + digit
      setDisplay(newDisplay.length > 10 ? display : newDisplay)
    }
  }

  const handleOperator = (op) => {
    const current = parseFloat(display)

    if (prevValue !== null && !waitingForOperand) {
      const result = calculate(prevValue, current, operator)
      setDisplay(formatDisplay(result.toString()))
      setPrevValue(result === 'Error' ? null : result)
    } else {
      setPrevValue(current)
    }

    setOperator(op)
    setWaitingForOperand(true)
  }

  const handleEquals = () => {
    if (operator === null || prevValue === null) return
    const current = parseFloat(display)
    const result = calculate(prevValue, current, operator)
    setDisplay(formatDisplay(result.toString()))
    setPrevValue(null)
    setOperator(null)
    setWaitingForOperand(true)
  }

  const handleAC = () => {
    setDisplay('0')
    setPrevValue(null)
    setOperator(null)
    setWaitingForOperand(false)
  }

  const handlePlusMinus = () => {
    setDisplay(formatDisplay((parseFloat(display) * -1).toString()))
  }

  const handlePercent = () => {
    setDisplay(formatDisplay((parseFloat(display) / 100).toString()))
  }

  const handleClick = (label) => {
    if (label === 'AC') return handleAC()
    if (label === '+/-') return handlePlusMinus()
    if (label === '%') return handlePercent()
    if (label === '=') return handleEquals()
    if (['+', '−', '×', '÷'].includes(label)) return handleOperator(label)
    handleNumber(label)
  }

  const isOperatorActive = (label) => label === operator && waitingForOperand

  return (
    <div className="calculator">
      <div className="display">
        <span className="display-text">{display}</span>
      </div>
      <div className="buttons">
        {buttons.map((row, rowIdx) => (
          <div key={rowIdx} className="button-row">
            {row.map((label) => (
              <button
                key={label}
                className={[
                  'btn',
                  label === '0' ? 'btn-wide' : '',
                  ['+', '−', '×', '÷', '='].includes(label) ? 'btn-operator' : '',
                  ['AC', '+/-', '%'].includes(label) ? 'btn-function' : '',
                  isOperatorActive(label) ? 'btn-operator-active' : '',
                ].join(' ').trim()}
                onClick={() => handleClick(label)}
              >
                {label}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
