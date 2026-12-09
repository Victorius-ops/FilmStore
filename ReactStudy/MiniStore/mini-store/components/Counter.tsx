"use client"
import { useState } from "react"

export function Counter() {
  const [count, setCount] = useState(0)
  return (
    <h2>Счёт: {count} 
    <button onClick={() => setCount(count + 1)}
        style={{fontSize:25}}>
      +
    </button>
    <button onClick={() => setCount(count - 1)}
        disabled={count <= 0}
        style={{fontSize:25}}>
      {count <= 0 ? 'Из нуля невозможно убавить единицу' : '–'}
    </button>
    </h2>
  )
}