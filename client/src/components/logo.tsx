import { Link } from "react-router";

export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="AlumLens home"
      className="flex items-center gap-2.5 rounded-full"
    >
      <img src="/favicon.svg" alt="" width={34} height={34} />
      <span className="text-xl font-semibold tracking-tight">AlumLens</span>
    </Link>
  );
}
