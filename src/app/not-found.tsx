// 17Dec2026 - Used Composer via Cursor to server-redirect unknown routes to / (fix flaky client replace)
import { redirect } from "next/navigation";

export default function NotFound() {
  redirect("/");
}
