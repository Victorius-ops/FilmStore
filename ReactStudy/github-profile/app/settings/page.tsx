import { auth } from "@/auth"
export default async function SettingsPage() {
    const session = await auth()
    return(
        <section>
        <h2>Настройки аккаунта:{session?.user?.name}</h2>
        </section>
    )
}