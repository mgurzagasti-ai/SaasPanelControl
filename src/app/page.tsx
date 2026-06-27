import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-16">
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <section>
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-cyan-300/90">
            SaaS para gestion de clientes y contenido
          </p>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
            Un panel elegante para manejar redes, sitios, clientes y respuestas con IA.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Base profesional en Next.js para operar varios negocios desde una misma
            plataforma multi-tenant, con dashboard, calendario, publicaciones, mensajes y
            flujo listo para futuras integraciones.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/dashboard"
              className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Entrar al dashboard
            </Link>
            <Link
              href="/login"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Ver login
            </Link>
          </div>
        </section>

        <section className="rounded-[36px] border border-white/10 bg-slate-950/70 p-8 shadow-[0_30px_100px_rgba(2,6,23,0.45)] backdrop-blur">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ["Clientes", "12 activos", "Control total del negocio y su operacion digital."],
              ["Redes", "21 conectadas", "Facebook, Instagram y YouTube listos para integrar."],
              ["Mensajes", "19 pendientes", "Bandeja unificada con sugerencias de IA."],
              ["Sitios", "8 online", "Webs, dominios, hosting y alertas tecnicas."],
            ].map(([title, value, description]) => (
              <div
                key={title}
                className="rounded-[24px] border border-white/10 bg-white/5 p-5"
              >
                <p className="text-sm text-slate-300">{title}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
