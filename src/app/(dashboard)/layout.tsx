import Header from "@/components/layouts/dashboard/header";
import Footer from "@/components/layouts/dashboard/footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="dashboard-layout">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
