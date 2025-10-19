export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="auth-layout min-h-screen">{children}</div>
      </body>
    </html>
  );
}
