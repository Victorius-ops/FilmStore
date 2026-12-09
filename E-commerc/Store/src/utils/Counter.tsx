import { useState } from "react"

export function Counter() {
    const [count, setCount] = useState(0)
    return (
        <>
            <h1>Счёт, {count}</h1>
            <button onClick={() => setCount(count + 1)}>+1</button>
            <button onClick={() => setCount(count - 1)}>-1</button>
            <button onClick={() => setCount(0)}>Сбросить счёт</button>
        </>
    )
}