import { LoginForm } from "@/components/login-form";
import { ThemeToggle } from "@/components/theme-toggle";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex justify-end">
          <ThemeToggle />
        </div>
        <div className="flex flex-1 items-center py-8">
          <div className="w-full rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
            <LoginForm />
          </div>
        </div>
      </div>
    </main>
  );
}
