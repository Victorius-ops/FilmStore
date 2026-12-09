// import { products } from "@/data/products"
import { randomUUID } from "node:crypto"
import { promises as fs } from "node:fs"
import path from "node:path"

export async function GET() {
        const filePath = path.join(
        process.cwd(),
        "data",
        "products.json"
    )
    
    const content = await fs.readFile(filePath, "utf-8")

    const products = JSON.parse(content)

    return Response.json(products)
}

export async function POST(request: Request) {
    let body: unknown

    try {
        body = await request.json()
    } catch {
        return Response.json(
            { error: "Отправьте корректный JSON" },
            { status: 400 }
        )
    }

    if (typeof body !== "object" || body === null || !("title" in body) || typeof body.title !== "string") {
        return Response.json(
            { error: "Название задачи обязательно" },
            { status: 400 }
        )
    }
    if ( !("price" in body) || typeof body.price !== "string") {
        return Response.json(
            {error: "Выберите количество товара"},
            {status: 400}
        )
    }
    if ( !("description" in body) || typeof body.description !== "string") {
        return Response.json(
            {error: "Выберите количество товара"},
            {status: 400}
        )
    }
    if ( !("category" in body) || typeof body.category !== "string") {
        return Response.json(
            {error: "Выберите количество товара"},
            {status: 400}
        )
    }
    const title = body.title.trim()

    if (title.length < 3) {
        return Response.json(
            { error: "Минимум 3 символа" },
            { status: 400 }
        )
    }
    const price = body.price
    const description = body.description
    const category = body.category


    const filePath = path.join(
        process.cwd(),
        "data",
        "products.json"
    )

    const content = await fs.readFile(filePath, "utf-8")
    const products = JSON.parse(content)

    const newProduct = {
        id: randomUUID(),
        title: title,
        price: price,
        description: description,
        category: category
    }

    products.push(newProduct)

    await fs.writeFile(
        filePath,
        JSON.stringify(products, null, 2),
        "utf-8"
    )

    return Response.json(
        newProduct,
        { status: 201 }
    )
}