"use client";
import React from "react";
import { useAppSelector } from "../store/hooks";
import { RootState } from "../store";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const user = useAppSelector((state: RootState) => state.auth.currentUser);
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push("/register");
  }, [user]);

  return <>{user && children}</>;
}
