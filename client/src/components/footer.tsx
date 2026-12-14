import { Link } from "react-router";
import Logo from "@/components/logo";
import { comingSoon } from "@/lib/features";

const links = [
  { title: "Companies", to: "/companies" },
  { title: "Gap report", to: "/gap-report" },
  { title: "Leaderboard", to: "/leaderboard" },
  { title: "For seniors", to: "/seniors" },
  { title: "Privacy", to: comingSoon("privacy") },
  { title: "Contact", to: comingSoon("contact") },
];

export default function Footer() {
  return (
    <footer className="border-t border-border px-4">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-muted-foreground">
            A student project, starting at SGSITS Indore.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {links.map((link) => (
              <li key={link.title}>
                <Link
                  to={link.to}
                  className="inline-block py-2 text-sm text-muted-foreground hover:text-foreground"
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
