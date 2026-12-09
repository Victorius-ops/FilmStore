import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

export const {
    handlers, // HTTP-обработчик Auth.js 
    auth, // Проверить сессию на сервере
    signIn, // Начать вход
    signOut // Завершить сессию приложения
} = NextAuth({providers: [GitHub]})