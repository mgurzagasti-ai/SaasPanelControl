import { Sidebar } from "@/components/layout/sidebar";

interface AppShellProps {
  title: string;
  description: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

export function AppShell({
  title,
  description,
  action,
  children,
}: AppShellProps) {
  return (
    <div className="mx-auto grid min-h-screen max-w-[1600px] gap-6 px-4 py-4 lg:grid-cols-[300px_minmax(0,1fr)] lg:px-6">
      <div className="lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)]">
        <Sidebar />
      </div>
      <main className="rounded-[32px] border border-white/10 bg-slate-900/60 p-6 shadow-[0_20px_80px_rgba(2,6,23,0.35)] backdrop-blur lg:p-8">
        <header className="mb-8 flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/80">
              Plataforma SaaS multi-tenant
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">
              {title}
            </h1>
            <p className="mt-3 max-w-3xl text-base text-slate-300">{description}</p>
          </div>
          {action}
        </header>
        <div className="space-y-6">{children}</div>
      </main>
    </div>
  );
}
