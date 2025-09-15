import "bootstrap/scss/bootstrap.scss"; // Import bootstrap CSS
import "./css/font-awesome.min.css";
import "./globals.scss";
import { Header } from "./components/header";
import { Navigation } from "./components/navigation";
import { Footer } from "./components/footer";
import { FooterDisclosure } from "./components/disclosure";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <Navigation />
        {children}
        <FooterDisclosure />
        <Footer />
      </body>
    </html>
  );
}
