import Link from "next/link"

export function Sidebar() {
  return (
    <aside>
      <h3>Меню кабинета</h3>

      <nav>
        <Link href="/dashboard">
            Перейти в ЛК
        </Link>

        <Link href="/dashboard/settings">
          Настройки ЛК
        </Link>
      </nav>
    </aside>
  )
}