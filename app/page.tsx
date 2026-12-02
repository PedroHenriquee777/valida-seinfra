import { redirect } from "next/navigation";

export default function RootPage() {
  // TEMPORÁRIO: validar a sessão aqui antes de decidir o destino.
  redirect("/login");
}