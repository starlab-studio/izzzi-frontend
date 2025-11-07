import Header from "@/components/layouts/dashboard/header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="dashboard-layout">
      <Header />
      {children}
    </div>
  );
}
