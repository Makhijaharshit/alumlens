import { Outlet } from "react-router";
import Footer from "@/components/footer";
import Header from "@/components/header";

/** Header and footer shared by every page. */
export default function Layout() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip">
      <Header />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
