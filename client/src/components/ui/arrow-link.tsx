import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { cn } from "@/lib/utils";

type ArrowLinkProps = {
  to: string;
  children: React.ReactNode;
  size?: "sm" | "lg";
  className?: string;
  onClick?: () => void;
};

/** The template's pill button: the arrow slides across on hover. */
export default function ArrowLink({ to, children, size = "lg", className, onClick }: ArrowLinkProps) {
  const large = size === "lg";
  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn(
        "group relative inline-flex w-fit items-center overflow-hidden rounded-full bg-foreground text-sm font-medium whitespace-nowrap text-background transition-all duration-500 motion-reduce:transition-none",
        large
          ? "h-12 ps-6 pe-14 hover:ps-14 hover:pe-6"
          : "h-10 ps-4 pe-12 hover:ps-12 hover:pe-4",
        className,
      )}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "absolute right-1 flex items-center justify-center rounded-full bg-background text-foreground transition-all duration-500 group-hover:rotate-45 motion-reduce:transition-none",
          large
            ? "size-10 group-hover:right-[calc(100%-44px)]"
            : "size-8 group-hover:right-[calc(100%-36px)]",
        )}
      >
        <ArrowUpRight size={16} />
      </span>
    </Link>
  );
}
