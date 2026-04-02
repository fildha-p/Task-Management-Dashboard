"use client";

import dynamic from "next/dynamic";

export const DashboardShell = dynamic(
  () => import("@/components/dashboard-client").then((module) => module.DashboardClient),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Loading dashboard...</p>
      </div>
    ),
  },
);
