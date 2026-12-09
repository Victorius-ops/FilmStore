import type { Metadata } from "next";
import "./globals.css";
import styles from "@/styles/MainPage.module.css"
// import styles from "./page.module.css";
import { ReactNode } from "react";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "MiniStore",
  description: "Мини магазин электроники",
};

export default function RootLayout({ children }: {children: ReactNode}) {
  return (
    <html lang="ru">
      <body>
        <div className={styles.startPage}>
        <Header />
        </div>
        {children}
      </body>
    </html>
  );
}