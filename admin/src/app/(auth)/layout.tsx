import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login - Car wash",
  description: "Sign in to your account ",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {children}
    </div>
  );
}
