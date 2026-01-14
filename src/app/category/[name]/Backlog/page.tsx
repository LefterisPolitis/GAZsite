import { redirect } from "next/navigation";

// άμεση ανακατεύθυνση από /category/Backlog προς /backlog
export const dynamic = "force-dynamic";
export default function BacklogRedirect() {
  redirect("/backlog");
}
