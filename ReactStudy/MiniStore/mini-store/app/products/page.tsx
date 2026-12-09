"use client"
import { FavoriteButton } from "@/components/FavoriteButton";
import styles from "@/styles/ItemCard.module.css"
import Link from "next/link"
import SearchInput from "@/components/SearchInput";
import { useEffect, useState } from "react";


type Product = {
id: number,
name: string,
inStock: boolean
}

type Props = {
  searchParams: Promise<{
    query?: string | string[];
  }>
}



export default async function ProjectsPage( {searchParams }: Props) {

    const [products, setProducts] = useState<Product[]>([])
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)
  async function loadProducts() {
        const response = await fetch("/api/products")
        if (!response?.ok) {
            throw new Error("Не удалось загрузить задачи") 
        }
        const data: Product[] = await response.json()
        setProducts(data)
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

  const params = await searchParams;

  const query = typeof params.query === "string"
  ? params.query
  : "";
  const filteredProducts = products.filter((product) => product.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <main>
      <h1>Товары в разделе Электорника</h1>
      <h1>Товары из Api</h1>
      <SearchInput />
        <p>Поисковый запрос: {query || "Не указан"}</p>
        {query.length <= 0 ? (
        
          products.map((product) => (
              <div className={styles.card} key={product.id}>
                <p className={styles.info}>
                <h2>{product.name}</h2>
                <h3>{product.inStock ? 'Товар в наличии' : 'Товара нет в наличии'} </h3>
                </p>
                <Link className={styles.moreInfo} href={`/products/${product.id}`}>Подробнее</Link>
              </div>
            ))
            ) : (
        filteredProducts.length <= 0 ? 
        (<>
        <div>Не найдено подходящих товаров</div>
        </>)
        :
      (<div>
        <p>Найдено: {filteredProducts.length}</p>
          {
            filteredProducts.map((product) => (
              <div key={product.id}>
                <h2>{product.name}</h2>
                <h3>{product.inStock ? 'Товар в наличии' : 'Товара нет в наличии'} </h3>
                <Link href={`/products/${product.id}`}>Подробнее</Link>
              </div>
            ))
          }
      </div>))}
    </main>
  )
}


// export default function ProductsList() {
// const products = [
//     { id: 1, name: "Ноутбук", price: 50000 },
//     { id: 2, name: "Мышка", price: 1500 },
//     { id: 3, name: "Клавиатура", price: 3500 },
// ];

//   return (
//     <section>
//       <h1>Список продуктов:</h1>
//         <div>
//         {products.map((products, index) => (
//         <h2 key={index}>Название - {products.name}
//         <p>Цена - {products.price}</p>
//         <FavoriteButton></FavoriteButton>
//         <br />
//         </h2>))}
//       </div>
//     </section>
//   )
// }

