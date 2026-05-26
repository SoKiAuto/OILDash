export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // ✅ added min-h-0 so flex child doesn't overflow parent
    <section className="h-full w-full min-h-0 overflow-hidden flex flex-col">
      {children}
    </section>
  );
}