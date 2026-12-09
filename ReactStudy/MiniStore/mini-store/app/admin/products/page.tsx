"use client";

import { FavoriteButton } from "@/components/FavoriteButton";
import styles from "@/styles/ItemCard.module.css"
import Link from "next/link"
import SearchInput from "@/components/SearchInput";
import { useEffect, useState } from "react";


type Product = {
id: string,
title: string,
price: number,
description: string,
category: string
}

type Props = {
  searchParams: Promise<{
    query?: string | string[];
  }>
}



export default  function ProjectsPage() {

    const [products, setProducts] = useState<Product[]>([])
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)
    const [isPending, setIsPending] = useState(false)
    const [title, setTitle] = useState("")
    const [price, setPrice] = useState("")
    const [description, setDescription] = useState("")
    const [category, setCategory] = useState("")


  async function loadProducts() {
        const response = await fetch("/api/products")
        if (!response?.ok) {
            throw new Error("Не удалось загрузить задачи") 
        }
        const data: Product[] = await response.json()
        setProducts(data)
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError("")
        setIsPending(true)

        try {
            const response = await fetch("/api/products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: title,
                    price: price,
                    description: description,
                    category: category
                })
            })
            if (!response.ok) {
                throw new Error("Не удалось добавить задачу")
            }
            const newOrder: Product = await response.json()
            setProducts((prev) => [...prev, newOrder])
            setTitle("")
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            }
        } finally {
            setIsPending(false)
        }
    }
    
useEffect(() => {
        async function init() {
            try {
                await loadProducts()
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


  return (
    <main>
        <form onSubmit={handleSubmit}>
                <input
                    name="title"
                    value={title}
                    onChange={(event) => {setTitle(event.target.value)}}
                    placeholder="Название"
                />
                <input
                    type="number"
                    name="price"
                    value={price}
                    onChange={(event) => {setPrice(event.target.value)}}
                    placeholder="Цена"
                />
                <input
                    name="description"
                    value={description}
                    onChange={(event) => {setDescription(event.target.value)}}
                    placeholder="Краткое описание"
                />
                <input
                    name="category"
                    value={category}
                    onChange={(event) => {setCategory(event.target.value)}}
                    placeholder="Категория товара"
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
      <h1>Товары из Api</h1>
        {
        
          products.map((product) => (
              <div className={styles.card} key={product.id}>
                <p className={styles.info}>
                <h2>{product.title}</h2>
                <h3>{product.price} рублей</h3>
                <h4>{product.description}</h4>
                <h4>{product.category}</h4>
                </p>
                <Link className={styles.moreInfo} href={`/products/${product.id}`}>Подробнее</Link>
              </div>
            ))
            }
    </main>
  )
}