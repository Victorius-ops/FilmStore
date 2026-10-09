import { useState } from "react"

interface GreetingProps {
    name: string
}
export function Greeting({ name }: GreetingProps) {
    const [count, setCount] = useState(0)
    return (
        <>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>+1</button>
            <h1>Hello, {name}</h1>
        </>
    )
}