import { Menu, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import Logo from "@/components/logo";
import ArrowLink from "@/components/ui/arrow-link";
import { comingSoon } from "@/lib/features";
import { cn } from "@/lib/utils";

const navigation = [
  { title: "Home", to: "/" },
  { title: "Companies", to: "/companies" },
  { title: "Gap report", to: "/gap-report" },
  { title: "Leaderboard", to: "/leaderboard" },
  { title: "For seniors", to: "/seniors" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 50);
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => desktop.matches && setMenuOpen(false);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", onResize);
    };
  }, []);

  return (
    <header className="sticky inset-x-0 top-0 z-50 flex h-20 items-center justify-center px-4">
      <div
        className={cn(
          "flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border border-transparent transition-all duration-500 motion-reduce:transition-none",
          scrolled && "border-border/60 bg-background/80 p-2.5 shadow-xl shadow-foreground/5 backdrop-blur-lg",
        )}
      >
        <Logo />

        <nav aria-label="Main" className="rounded-full bg-muted p-0.5 max-lg:hidden">
          <ul className="flex">
            {navigation.map((item) => (
              <li key={item.title}>
                <Link
                  to={item.to}
                  aria-current={item.to === pathname ? "page" : undefined}
                  className="block rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground aria-[current]:bg-background aria-[current]:text-foreground"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ArrowLink to={comingSoon("sign-up")} size="sm" className="max-lg:hidden">
          Sign up
        </ArrowLink>

        <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <Dialog.Trigger
            aria-label="Open menu"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-background lg:hidden"
          >
            <Menu size={20} />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content
              aria-describedby={undefined}
              className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-background px-4 pb-8"
            >
              <Dialog.Title className="sr-only">Menu</Dialog.Title>
              <div className="flex h-20 shrink-0 items-center justify-between">
                <Logo onClick={() => setMenuOpen(false)} />
                <Dialog.Close
                  aria-label="Close menu"
                  className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-border"
                >
                  <X size={20} />
                </Dialog.Close>
              </div>
              <nav aria-label="Main" className="py-6">
                <ul>
                  {navigation.map((item) => (
                    <li key={item.title}>
                      <Link
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        aria-current={item.to === pathname ? "page" : undefined}
                        className="block py-3 text-3xl font-medium tracking-tight text-muted-foreground aria-[current]:text-foreground"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <ArrowLink to={comingSoon("sign-up")} onClick={() => setMenuOpen(false)}>
                Sign up
              </ArrowLink>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
