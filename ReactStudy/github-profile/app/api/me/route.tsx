"use server only"
import { auth } from "@/auth"
export async function GET() {
    const session = await auth()
    if (!session?.user){
        return Response.json(
            {error: "Необходимо авторизоваться"},
            {status: 401}
        )
    }
    const content = {
        name: session.user.name,
        email: session.user.email,
        authenticated: true
    }

    return Response.json(content)
}