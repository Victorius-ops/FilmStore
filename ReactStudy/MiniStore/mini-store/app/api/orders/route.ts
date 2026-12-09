import { promises as fs } from "node:fs"
import path from "node:path"
import { randomUUID } from "node:crypto"
import { error } from "node:console"

export async function GET() {
        const filePath = path.join(
        process.cwd(),
        "data",
        "orders.json"
    )
    
    const content = await fs.readFile(filePath, "utf-8")

    const orders = JSON.parse(content)

    return Response.json(orders)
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
    if ( !("quantity" in body) || typeof body.quantity !== "string") {
        return Response.json(
            {error: "Выберите количество товара"},
            {status: 400}
        )
    }
     if ( !("status" in body) || typeof body.status !== "string") {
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
    const amount = body.quantity
    const status = body.status

    const filePath = path.join(
        process.cwd(),
        "data",
        "orders.json"
    )

    const content = await fs.readFile(filePath, "utf-8")
    const orders = JSON.parse(content)

    const newOrder = {
        id: randomUUID(),
        order: title,
        quantity: amount,
        status: status
    }

    orders.push(newOrder)

    await fs.writeFile(
        filePath,
        JSON.stringify(orders, null, 2),
        "utf-8"
    )

    return Response.json(
        newOrder,
        { status: 201 }
    )
}