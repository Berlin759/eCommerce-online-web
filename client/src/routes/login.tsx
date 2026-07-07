import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { api } from "@/lib/api";
import { useStore } from "@/lib/store";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { LogIn, UserPlus } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign In — TrendVastra" }] }),
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  const { setAuth } = useStore();
  const [loading, setLoading] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({ name: "", email: "", password: "" });

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const { token, user } = await api.login(loginForm.email, loginForm.password);
      setAuth(token, user);
      toast.success("Welcome back!");
      navigate({ to: "/" });
    } catch (err: any) {
      toast.error(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const { token, user } = await api.register(registerForm.name, registerForm.email, registerForm.password);
      setAuth(token, user);
      toast.success("Account created. Welcome!");
      navigate({ to: "/" });
    } catch (err: any) {
      toast.error(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-luxe py-16 md:py-24">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-10">
          <p className="eyebrow">Welcome</p>
          <h1 className="font-display text-4xl md:text-5xl mt-2">Sign In or Register</h1>
          <div className="gold-divider w-24 mx-auto mt-6" />
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="w-full grid grid-cols-2 h-auto p-1 bg-muted rounded-none">
            <TabsTrigger value="login" className="py-3 text-xs tracking-[0.25em] uppercase data-[state=active]:bg-background data-[state=active]:shadow-none rounded-none">
              <LogIn className="h-3.5 w-3.5 mr-2" /> Sign In
            </TabsTrigger>
            <TabsTrigger value="register" className="py-3 text-xs tracking-[0.25em] uppercase data-[state=active]:bg-background data-[state=active]:shadow-none rounded-none">
              <UserPlus className="h-3.5 w-3.5 mr-2" /> Register
            </TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="mt-8">
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="eyebrow text-foreground block mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={loginForm.email}
                  onChange={(e) => setLoginForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="eyebrow text-foreground block mb-2">Password</label>
                <input
                  type="password"
                  required
                  value={loginForm.password}
                  onChange={(e) => setLoginForm((f) => ({ ...f, password: e.target.value }))}
                  className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-ink text-primary-foreground py-4 text-xs tracking-[0.28em] uppercase font-semibold hover:bg-gold hover:text-ink transition disabled:opacity-50"
              >
                {loading ? "Signing in…" : "Sign In"}
              </button>
            </form>
          </TabsContent>

          <TabsContent value="register" className="mt-8">
            <form onSubmit={handleRegister} className="space-y-5">
              <div>
                <label className="eyebrow text-foreground block mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  value={registerForm.name}
                  onChange={(e) => setRegisterForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="eyebrow text-foreground block mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="eyebrow text-foreground block mb-2">Password</label>
                <input
                  type="password"
                  required
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm((f) => ({ ...f, password: e.target.value }))}
                  className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-ink text-primary-foreground py-4 text-xs tracking-[0.28em] uppercase font-semibold hover:bg-gold hover:text-ink transition disabled:opacity-50"
              >
                {loading ? "Creating account…" : "Create Account"}
              </button>
            </form>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
