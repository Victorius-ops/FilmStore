import { ReactNode } from "react";
import { Sidebar } from "@/components/SideBard";

export default function DashboardLayout({ children }: {children: ReactNode}) {
  return (
    <div style={{display: "flex", gap: 30, margin: 20}}>
        <Sidebar />
        <section>{children}</section>
    </div>
  )}