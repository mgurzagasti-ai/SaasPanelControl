import Link from "next/link";

const navigation = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/clientes", label: "Clientes" },
  { href: "/publicaciones", label: "Publicaciones" },
  { href: "/calendario", label: "Calendario" },
  { href: "/mensajes", label: "Mensajes" },
  { href: "/ia", label: "Agente IA" },
  { href: "/configuracion", label: "Configuracion" },
];

export function Sidebar() {
  return (
    <aside className="flex h-full flex-col rounded-[32px] border border-white/10 bg-slate-950/80 p-5 shadow-[0_30px_80px_rgba(2,6,23,0.55)] backdrop-blur">
      <Link href="/" className="rounded-[24px] border border-cyan-400/20 bg-cyan-400/10 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200/90">
          Social AI Suite
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-white">MartIn Control</h1>
        <p className="mt-2 text-sm text-slate-300">
          Panel central para clientes, contenido, sitios y automatizaciones.
        </p>
      </Link>

      <nav className="mt-8 flex flex-1 flex-col gap-2">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/8 hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
        <p className="text-sm font-semibold text-white">Estado del workspace</p>
        <p className="mt-2 text-sm text-slate-300">
          MVP armado con datos mock, listo para sumar Auth, Prisma e integraciones reales.
        </p>
      </div>
    </aside>
  );
}
