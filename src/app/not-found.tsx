import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300/80">
        404
      </p>
      <h1 className="mt-4 text-4xl font-semibold text-white">Cliente no encontrado</h1>
      <p className="mt-4 max-w-xl text-slate-300">
        La vista solicitada no existe dentro del demo actual del workspace.
      </p>
      <Link
        href="/dashboard"
        className="mt-8 rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950"
      >
        Volver al dashboard
      </Link>
    </main>
  );
}
