"use client";

import { useEffect, useState } from "react"

interface Order {
    id: number 
    title: string
    quantity: number
    status: string
}

export default function OrdersPage() {

    const [orders, setOrders] = useState<Order[]>([])
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)

    // Форма
    const [title, setTitle] = useState("")
    const [amount, setAmount] = useState("")
    const [status, setStatus] = useState("")
    const [isPending, setIsPending] = useState(false)
    
    // Get - получение задач
    async function loadTasks() {
        const response = await fetch("/api/orders")
        if (!response?.ok) {
            throw new Error("Не удалось загрузить заказы") 
        }
        const data: Order[] = await response.json()
        setOrders(data)
        console.log(orders)
    }

    useEffect(() => {
        async function init() {
            try {
                await loadTasks()
            } catch (error) {
                if (error instanceof Error) {
                    setError(error.message)
                } else {
                    setError("Произошла неизвестная ошибка")
                }
            } finally {
                setLoading(false)
            }
        }
        init()
    }, [])

    // Post - добавление новой задачи

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError("")
        setIsPending(true)

        try {
            const response = await fetch("/api/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: title,
                    quantity: amount,
                    status: status
                })
            })
            if (!response.ok) {
                throw new Error("Не удалось добавить задачу")
            }
            const newOrder: Order = await response.json()
            setOrders((prev) => [...prev, newOrder])
            setTitle("")
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            }
        } finally {
            setIsPending(false)
        }
    }

    return (
        <section>
            <h1>Мои задачи</h1>
            
            <form onSubmit={handleSubmit}>
                <input
                    name="title"
                    value={title}
                    onChange={(event) => {setTitle(event.target.value)}}
                    placeholder="Название заказа"
                />
                <input
                    type="number"
                    name="amount"
                    value={amount}
                    onChange={(event) => {setAmount(event.target.value)}}
                    placeholder="Количество товара"
                />
                <input
                    name="status"
                    value={status}
                    onChange={(event) => {setStatus(event.target.value)}}
                    placeholder="Статус"
                />
                {
                    error && (
                        <p style={{color: "red"}}>
                            {error}
                        </p>
                    )
                }
                <button type="submit" disabled={isPending}>
                    {isPending ? "Добавляем..." : "Добавить"}
                </button>
            </form>
            {orders.map((order) => (
                <h2>
                <h3>Название:{order.title}</h3>
                <h3>Количество:{order.quantity}</h3>
                <h3>Статус:{order.status}</h3>
                <h3>ID:{order.id}</h3>
                </h2>
            ))}
        </section>
        )
}