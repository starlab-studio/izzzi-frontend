export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <main className="auth-layout min-h-screen">{children}</main>;
}
