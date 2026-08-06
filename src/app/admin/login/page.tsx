import { redirect } from "next/navigation";
import { isAuthed } from "@/lib/session";
import { LoginForm } from "@/components/admin/login-form";

export default async function AdminLoginPage() {
  if (await isAuthed()) redirect("/admin");
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-bold">Admin Login</h1>
          <p className="text-sm text-muted-foreground">
            Sign in to manage portfolio projects
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
