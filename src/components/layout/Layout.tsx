import { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => (
  <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute inset-x-0 top-[-220px] h-[420px] bg-primary/30 blur-[140px]" />
      <div className="absolute bottom-[-120px] left-12 h-[380px] w-[380px] rounded-full bg-secondary/20 blur-[200px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(255,255,255,0.06),transparent_45%)]" />
    </div>

    <div className="relative z-10 flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-10">{children}</div>
      </main>

      <Footer />
    </div>
  </div>
);

export default Layout;
