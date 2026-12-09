import { promises as fs } from "node:fs"
import path from "node:path"

interface Product {
id: string,
title: string,
price: number,
description: string,
category: string
}

export async function PATCH(request: Request, { params }: { params: Promise<{id: string}> }) {
    const { id } = await params
    const body = await request.json()

    const filePath = path.join(
        process.cwd(),
        "data",
        "products.json"
    )
    
    const content = await fs.readFile(filePath, "utf-8")
    const products: Product[] = JSON.parse(content)

    const product = products.find((product) => product.id === id)

    if (!product) {
        return Response.json(
            {error: "Товар не найден"},
            {status: 404}
        )
    }

    if (typeof body.price !== "number") {
        return Response.json(
            {error: "Цена должена быть цифрой"},
            {status: 400}
        )
    }

    product.price = body.price

    await fs.writeFile(
        filePath,
        JSON.stringify(product, null, 2),
        "utf-8"
    )

    return Response.json(product)

}

// const response = await fetch("/api/tasks/1", {
//     method: "DELETE"
// })
// console.log(await response.json())


export async function DELETE(request: Request, { params }: { params: Promise<{id: string}> }) {
    const { id } = await params

    const filePath = path.join(
        process.cwd(),
        "data",
        "products.json"
    )
    
    const content = await fs.readFile(filePath, "utf-8")
    const products: Product[] = JSON.parse(content)

    const product = products.find((task) => task.id === id)

    if (!product) {
        return Response.json(
            {error: "Задача не найдена"},
            {status: 404}
        )
    }

    const updatedTasks = products.filter((product) => product.id !== id)

    await fs.writeFile(
        filePath,
        JSON.stringify(updatedTasks, null, 2),
        "utf-8"
    )

    return Response.json({
        message: "Задача удалена"
    })

}