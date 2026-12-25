import type { Metadata } from "next";
export const metadata: Metadata = { title: "Contato demonstrativo", alternates: { canonical: "/contato" } };
export default function Layout({children}: {children: React.ReactNode}) { return children; }
