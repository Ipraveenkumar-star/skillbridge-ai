import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Logo";
import { Nav } from "@/components/Nav";
import { createClient } from "@/lib/supabase/server";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link href="/dashboard"><Logo /></Link>
        <Nav />
        <div className="sidebar-foot">
          <p className="muted truncate text-xs">{data.user.email}</p>
          <form action="/auth/signout" method="post">
            <button className="btn btn-ghost mt-2 w-full" type="submit">Sign out</button>
          </form>
        </div>
      </aside>
      <main className="app-main">{children}</main>
    </div>
  );
}
