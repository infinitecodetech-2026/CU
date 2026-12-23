import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ADMIN_CREDENTIALS, useData } from "@/lib/store";

export default function AdminLoginDialog({ open, onOpenChange }) {
  const { loginAdmin } = useData();
  const navigate = useNavigate();
  const [email, setEmail] = useState(ADMIN_CREDENTIALS.email);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (loginAdmin(email, password)) {
      setError("");
      setPassword("");
      onOpenChange(false);
      toast.success("Welcome back, administrator.");
      navigate({ to: "/admin" });
      return;
    }
    setError("Those credentials do not match the demo account.");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md gap-0 overflow-hidden rounded-2xl border-border p-0">
        <div className="bg-olive px-6 py-6 text-white">
          <DialogHeader className="space-y-1 text-left">
            <DialogTitle className="font-heading text-xl font-bold text-white">
              Admin Panel Login
            </DialogTitle>
            <DialogDescription className="text-[13px] text-white/75">
              Committee members can manage banners, gallery, events, articles and the directory.
            </DialogDescription>
          </DialogHeader>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-6">
          <div className="space-y-1.5">
            <Label htmlFor="admin-email" className="text-[13px] font-semibold text-ink/80">
              Email
            </Label>
            <Input
              id="admin-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="username"
              className="h-11"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="admin-password" className="text-[13px] font-semibold text-ink/80">
              Password
            </Label>
            <Input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="admin"
              autoComplete="current-password"
              className="h-11"
              required
            />
          </div>

          {error && (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-[13px] font-medium text-destructive">
              {error}
            </p>
          )}

          <Button type="submit" className="h-11 w-full rounded-xl bg-olive text-sm font-semibold hover:bg-olive-dark">
            Enter Dashboard
          </Button>

          <div className="rounded-xl border border-dashed border-border bg-olive-tint px-3 py-2.5 text-[11.5px] leading-relaxed text-ink/55">
            <span className="font-semibold uppercase tracking-wider text-ink/45">Demo access</span>
            <br />
            {ADMIN_CREDENTIALS.email} · {ADMIN_CREDENTIALS.password}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}