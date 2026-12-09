import { auth, signIn } from "@/auth"

export default async function LoginPage() {

    const session = await auth()
  return (
    <main>
      <h1>Добро пожаловать!</h1>
         <section>
          <p>Войдите через GitHub, чтобы продолжить</p>
        </section>
    </main>
  )
}