import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Web & Network Tools",
  description: "Free web and network tools for DNS, IP, ports, headers, and more."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Arial, sans-serif", margin: 0 }}>
        <Header />
        <main style={{ maxWidth: 1000, margin: "0 auto", padding: 24 }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}