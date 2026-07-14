import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: projects } = await supabase
    .from("projects")
    .select("id, name, research_type, status")
    .order("created_at", { ascending: false })
    .limit(6);

  return (
    <div>
      <div className="flex justify-between items-center mb-7">
        <div>
          <h1 className="font-display font-semibold text-2xl">
            Selamat datang, {user?.email}
          </h1>
          <div className="font-mono text-[11px] uppercase text-ink-soft mt-1">
            {projects?.length ?? 0} proyek
          </div>
        </div>
        <button className="font-mono text-[11.5px] uppercase bg-brick text-white px-4.5 py-2.5 rounded-sm">
          + New Analysis
        </button>
      </div>

      <div className="font-mono text-[11px] uppercase text-ink-soft tracking-wide mb-3">
        Proyek Terbaru
      </div>

      {!projects || projects.length === 0 ? (
        <div className="border border-dashed border-line rounded p-8 text-center text-sm text-ink-soft font-mono">
          Belum ada proyek. Klik "New Analysis" untuk mulai.
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3.5">
          {projects.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-line rounded p-4"
            >
              <div className="font-mono text-[10px] uppercase text-ink-soft mb-1.5">
                {p.research_type}
              </div>
              <div className="font-semibold text-sm">{p.name}</div>
              <div className="text-xs text-ink-soft mt-1">{p.status}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
