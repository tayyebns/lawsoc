// Templates remount on navigation, so the CSS entrance in `.page-enter`
// replays for each new page. Pure CSS: it also runs before hydration.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
