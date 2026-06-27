import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-16">
      <div className="grid w-full gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[32px] border border-white/10 bg-slate-950/70 p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/80">
            Acceso visual MVP
          </p>
          <h1 className="mt-4 text-4xl font-semibold text-white">
            Bienvenido de nuevo
          </h1>
          <p className="mt-4 text-slate-300">
            Pantalla lista para sumar Auth.js en la siguiente etapa. Por ahora funciona como
            entrada visual a la plataforma.
          </p>
          <form className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Email</span>
              <input
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-500"
                placeholder="martin@socialai.com"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Contrasena</span>
              <input
                type="password"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-500"
                placeholder="••••••••"
              />
            </label>
            <button
              type="button"
              className="w-full rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Ingresar al panel
            </button>
          </form>
          <Link href="/dashboard" className="mt-5 inline-block text-sm text-cyan-200">
            Ir directo al dashboard demo
          </Link>
        </section>

        <section className="rounded-[32px] border border-white/10 bg-white/5 p-8">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              "Multi-tenant preparado para varios clientes",
              "Sidebar y layout principal reutilizable",
              "Dashboard con metricas, actividad y tareas",
              "Modulos visuales para publicaciones y mensajes",
            ].map((item) => (
              <div key={item} className="rounded-[24px] border border-white/10 bg-slate-950/65 p-5">
                <p className="text-sm leading-6 text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
