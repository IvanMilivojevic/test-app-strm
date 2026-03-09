import { cn } from "@/lib/utils";
import { BarChart3, Home, LayoutGrid, ShoppingBag, User } from "lucide-react";
import Link from "next/link";

const links = [
  { label: "Overview", icon: Home, href: "#" },
  { label: "Ecommerce", icon: ShoppingBag, href: "#" },
  { label: "Projects", icon: LayoutGrid, href: "#" },
  { label: "User profile", icon: User, href: "#" },
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  return (
    <aside
      className={cn(
        "flex h-full w-64 flex-col border-r bg-sidebar text-sidebar-foreground",
        className,
      )}
    >
      <div className="flex items-center gap-2 px-4 py-4 border-b border-sidebar-border">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
          <BarChart3 className="h-4 w-4" />
        </div>
        <div>
          <div className="text-sm font-semibold">Analytics</div>
          <div className="text-xs text-muted-foreground">Dashboard</div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-2 py-3">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={cn(
              "flex items-center gap-2 rounded-md px-2.5 py-2 text-sm text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              link.label === "Overview" &&
                "bg-sidebar-accent text-sidebar-accent-foreground",
            )}
          >
            <link.icon className="h-4 w-4" />
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>

      <div className="border-t border-sidebar-border px-4 py-3 text-xs text-muted-foreground">
        Signed in as <span className="font-medium">Alex Johnson</span>
      </div>
    </aside>
  );
}

