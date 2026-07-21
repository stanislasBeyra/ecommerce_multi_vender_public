import type { ReactNode } from "react";
import { AuthSplitLayout } from "@/components/layout/AuthSplitLayout";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <AuthSplitLayout>{children}</AuthSplitLayout>;
}
