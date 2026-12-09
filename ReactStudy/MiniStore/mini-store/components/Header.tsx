import Link from "next/link";
import styles from "@/styles/Header.module.css"

export function Header() {
    return (
        <header>
            <h2>Mini Store</h2>

            <nav className={styles.header}>
                <Link href="/">Главная</Link>
                <Link href="/about">О магазине</Link>
                <Link href="/products">Продукты</Link>
                <Link href="/dashboard">ЛК пользователя</Link>
            </nav>
        </header>
    )
}