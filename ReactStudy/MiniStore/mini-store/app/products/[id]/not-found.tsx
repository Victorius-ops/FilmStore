import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1>Ooops. <br />404 — Страница не найдена</h1>
      <p>Такого товара не существует в каталоге.</p>

      <Link href="/products">
        Вернуться к товарам
      </Link>
    </div>
  );
}