const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { Link } from "@tanstack/react-router";
import { AlertTriangle, Lock } from "lucide-react";
import { useState } from "react";

import { AuthLayout } from "@/components/auth/AuthLayout";
import { useAppInfo } from "@/components/auth/MfaParts";
import { AuthError, SubmitButton } from "@/components/auth/parts";
import { BreachedPasswordNote, PasswordRequirements } from "@/components/auth/PasswordPolicy";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { passwordErrorMessage, passwordRules, UNMET_POLICY_MESSAGE } from "@/lib/passwordPolicy";

// The /reset-password page; the reset email links here with ?token=.
export function ResetPasswordPage() {
  // Read raw: the router's search parser would turn an all-digit token into a number.
  const token = new URLSearchParams(window.location.search).get("token");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [breachedNote, setBreachedNote] = useState(false);
  const rules = passwordRules(useAppInfo()?.password_policy, password);

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (!rules.every((rule) => rule.met)) {
      setError(UNMET_POLICY_MESSAGE);
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setBusy(true);
    try {
      const result = await db.auth.resetPassword({ resetToken: token, newPassword: password });
      if (result?.password_breached) {
        setBreachedNote(true);
        setBusy(false);