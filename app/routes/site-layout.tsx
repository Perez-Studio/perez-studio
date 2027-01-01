import { Outlet, useLocation } from "react-router";
import { IdeaBox } from "~/components/IdeaBox";
import { SiteShell } from "~/components/SiteShell";

export default function SiteLayout() {
  const { pathname } = useLocation();
  return (
    <SiteShell>
      <Outlet />
      {/* The box leads to Contact, so Contact doesn't need it. */}
      {pathname.startsWith("/contact") ? null : <IdeaBox />}
    </SiteShell>
  );
}
