"use client";
import { useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { success } from "@/lib/toast";

/** Shows the success toast after returning from Google login. */
export default function WelcomeToast() {
  const { data: session } = authClient.useSession();
  useEffect(() => {
    const url = new URL(window.location.href);
    if (!session || !url.searchParams.has("welcome")) return;
    url.searchParams.delete("welcome");
    window.history.replaceState(null, "", url);
    success("Logged in successfully.");
  }, [session]);
  return null;
}
