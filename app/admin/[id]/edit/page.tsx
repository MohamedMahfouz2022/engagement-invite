import { notFound } from "next/navigation";
import InvitationForm from "@/app/admin/invitation-form";
import { requireAdmin } from "@/lib/admin";
export const dynamic = "force-dynamic";
export default async function EditInvitation({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("invitations").select("*").eq("id", id).single();
  if (error || !data) notFound();
  return <InvitationForm invitation={data}/>;
}
