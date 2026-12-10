import InvitationForm from "@/app/admin/invitation-form";
import { requireAdmin } from "@/lib/admin";
export const dynamic = "force-dynamic";
export default async function NewInvitation() { await requireAdmin(); return <InvitationForm/>; }
