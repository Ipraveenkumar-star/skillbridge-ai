import { profileCompletion } from "@/lib/profile";
import { createClient } from "@/lib/supabase/server";
import { ProfileForm } from "./ProfileForm";

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", auth.user!.id).single();
  const pct = profileCompletion(profile ?? {});

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Your profile</h1>
        <p className="muted mt-1 text-sm">The more complete it is, the better your recommendations will be.</p>
      </div>
      <div className="card p-4">
        <div className="flex justify-between text-sm"><span>Profile completion</span><span className="font-medium">{pct}%</span></div>
        <div className="progress mt-2"><div style={{ width: `${pct}%` }} /></div>
      </div>
      <ProfileForm profile={profile ?? {}} email={auth.user!.email ?? ""} />
    </div>
  );
}
