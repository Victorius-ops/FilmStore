import { auth, signIn, signOut } from "@/auth";

export default async function InOut() {
    const session = await auth()
    return(
        <h1>{!session?.user ? (
                <form action={async () => {
                    "use server";
                    await signIn("github", {
                    redirectTo: "/profile",
                    })
                }}>
                    <button type="submit">Войти через GitHub</button>
                </form>
                )
            : (
                <form action={async () => {
                    "use server";
                    await signOut()
                }}>
                    <button type="submit">Выйти из профиля</button>
                </form>
            )
        }</h1>
    )
}