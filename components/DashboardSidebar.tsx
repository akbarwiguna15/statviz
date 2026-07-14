const NAV_ITEMS = [
  "Dashboard",
  "Projects",
  "Datasets",
  "Templates",
  "History",
  "Profile",
  "Settings",
];

export default function DashboardSidebar() {
  return (
    <aside className="w-[196px] shrink-0 bg-forest-dark text-white/90 py-6">
      <div className="font-display text-base text-white px-5 pb-5 mb-3 border-b border-white/10">
        STATVIZ
      </div>
      <nav className="flex flex-col">
        {NAV_ITEMS.map((item, i) => (
          <a
            key={item}
            href={i === 0 ? "/dashboard" : "#"}
            className={`font-mono text-xs uppercase tracking-wide px-5 py-2.5 ${
              i === 0
                ? "text-white bg-white/10 border-r-[3px] border-brick"
                : "text-white/70"
            }`}
          >
            {item}
          </a>
        ))}
      </nav>
    </aside>
  );
}
