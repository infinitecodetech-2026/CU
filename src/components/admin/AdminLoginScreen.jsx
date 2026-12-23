import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { BrandMark } from "@/components/site/Brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ADMIN_CREDENTIALS, useData } from "@/lib/store";

export default function AdminLoginScreen() {
  const { loginAdmin } = useData();
  const navigate = useNavigate();
  const [email, setEmail] = useState(ADMIN_CREDENTIALS.email);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (loginAdmin(email, password)) {
      setError("");
      toast.success("Welcome back, administrator.");
      navigate({ to: "/admin" });
      return;
    }
    setError("Those credentials do not match the demo account.");
  };

  return (
    <div className="grid min-h-screen place-items-center bg-[#F4F6EE] px-5 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E1E6D6] bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-[#E1E6D6] bg-olive-tint px-6 py-5">
          <BrandMark className="h-11 w-11" />
          <div>
            <p className="font-heading text-[12.5px] font-extrabold tracking-[0.16em] text-olive">
              CU BATCH 18
            </p>
            <p className="font-heading text-[11px] uppercase tracking-[0.16em] text-ink/45">
              Admin Panel
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-6">
          <div>
            <h1 className="font-heading text-[19px] font-bold text-ink">Committee sign in</h1>
            <p className="mt-1 text-[12.5px] leading-relaxed text-ink/50">
              Manage banners, the media archive, events, articles and the member directory.
            </p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="admin-page-email" className="text-[12.5px] font-semibold text-ink/70">
              Email
            </Label>
            <Input
              id="admin-page-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-11"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="admin-page-password" className="text-[12.5px] font-semibold text-ink/70">
              Password
            </Label>
            <Input
              id="admin-page-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="admin"
              className="h-11"
              required
            />
          </div>

          {error && (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-[12.5px] font-medium text-destructive">
              {error}
            </p>
          )}

          <Button type="submit" className="h-11 w-full rounded-xl bg-olive text-sm font-semibold hover:bg-olive-dark">
            Enter Dashboard
          </Button>

          <div className="rounded-xl border border-dashed border-[#E1E6D6] bg-olive-tint px-3 py-2.5 text-[11.5px] leading-relaxed text-ink/55">
            <span className="font-semibold uppercase tracking-wider text-ink/40">Demo access</span>
            <br />
            {ADMIN_CREDENTIALS.email} · {ADMIN_CREDENTIALS.password}
          </div>
        </form>
      </div>
    </div>
  );
}