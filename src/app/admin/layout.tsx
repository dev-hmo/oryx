import type { Metadata } from "next";
import "../globals.css";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/fraunces/index.css";
import "@fontsource-variable/noto-sans-myanmar/index.css";
import "@fontsource/noto-serif-myanmar/600.css";
import { QueryProvider } from "@/components/providers/query-provider";
import AdminShell from "./admin-shell";

export const metadata: Metadata = {
  title: "ORYX Admin",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <QueryProvider>
          <AdminShell>{children}</AdminShell>
        </QueryProvider>
      </body>
    </html>
  );
}
