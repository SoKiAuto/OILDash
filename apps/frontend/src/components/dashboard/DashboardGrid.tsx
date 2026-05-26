interface Props {
  top: React.ReactNode;
  left: React.ReactNode;
  center: React.ReactNode;
  right: React.ReactNode;
  bottom: React.ReactNode;
}

export default function DashboardGrid({
  top,
  left,
  center,
  right,
  bottom,
}: Props) {
  return (
    <div
      className="
        h-full
        overflow-hidden
        grid
        grid-rows-[112px_1fr_54px]
        gap-[4px]
        px-[4px]
        pt-[4px]
        pb-[4px]
      "
    >
      {/* KPI */}
      <div className="overflow-hidden min-h-0">
        {top}
      </div>

      {/* CENTER ROW */}
      <div className="grid grid-cols-[260px_1fr_260px] gap-[8px] min-h-0">

        {/* LEFT — ✅ uses CSS var tokens */}
        <div className="min-h-0 overflow-hidden border border-border bg-card">
          {left}
        </div>

        {/* MAP — ✅ uses CSS var tokens */}
        <div className="min-h-0 overflow-hidden border border-primary-border bg-surface-0">
          {center}
        </div>

        {/* RIGHT — ✅ uses CSS var tokens */}
        <div className="min-h-0 overflow-hidden border border-border bg-card">
          {right}
        </div>

      </div>

      {/* BOTTOM — ✅ uses CSS var tokens */}
      <div className="min-h-0 overflow-hidden border border-border bg-card">
        {bottom}
      </div>
    </div>
  );
}