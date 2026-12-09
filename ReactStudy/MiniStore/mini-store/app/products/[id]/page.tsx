import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";

type Product = {
id: number,
name: string,
price: number,
category: string,
inStock: boolean
}
interface ProductPageProps {
    params: Promise<{
        id: string
    }>;
}


async function getProduct(id: string): Promise<Product| null> {
    const response = await fetch(`/api/products/${id}`)
    if (response.status === 404) {
        return null
    }
    if (!response.ok) {
        throw new Error("Не удалось загрузить пользователя")
    }
    const product: Product = await response.json()
    return product
}
// export async function generateMetadata({
//   params
// }: ProductPageProps): Promise<Metadata> {
//   const { id } = await params;

//   const product = getProduct(id);

//   if (!product) {
//     return {
//       title: "Товар не найден"
//     };
//   }

//   return {
//     title: `${product.name} | Каталог`,
//     description: product.description
//   };
// }

export default async function ProductPage({ params }: ProductPageProps ) {
    const { id } = await params;


    const product = await getProduct(id)
console.log(product)
    if (!product) {
        notFound();
    }

    return (
        <main>
            <Link href="/products">Назад к товарам</Link>
            <h1>{product?.name}</h1>
            <p>{product?.category}</p>
            <h3>Цена:</h3>
            <p>{product?.price} ₽ </p>
            <p>ID проекта:{product?.id} </p>
        </main>
    )
}