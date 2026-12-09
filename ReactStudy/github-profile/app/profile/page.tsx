import { auth } from "@/auth"
import Link from "next/link"
import { redirect } from "next/navigation"


export default async function name() {
    const session = await auth()
if (!session?.user) {
    redirect("/login")
  }
    return (
        <section>
            <img src={session.user.image} alt="Изображение профиля" width={80} height={80} />
            <h1>{session?.user?.name}</h1>
            <h1>{session?.user?.email}</h1>
            <h2>Статус:</h2> <span>Авторизован</span>
            <h2>
            <Link href="/settings">Настройки профиля</Link>
            </h2>
        </section>
    )
}