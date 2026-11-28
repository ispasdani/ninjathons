"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DropdownMenu } from "radix-ui";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { isCurrent, isMenu, NAV, type NavMenu } from "./nav-links";

const active = "bg-bg-secondary text-foreground";

/** The header nav from `sm` up: plain links, and menus for Play and Challenges. */
export function MainNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden items-center gap-1 sm:flex">
      {NAV.map((entry) =>
        isMenu(entry) ? (
          <NavDropdown key={entry.label} menu={entry} pathname={pathname} />
        ) : (
          <Button
            key={entry.href}
            variant="ghost"
            size="sm"
            className={cn(isCurrent(pathname, entry.href) && active)}
            asChild
          >
            <Link href={entry.href} aria-current={isCurrent(pathname, entry.href) ? "page" : undefined}>
              {entry.label}
            </Link>
          </Button>
        ),
      )}
    </nav>
  );
}

function NavDropdown({ menu, pathname }: { menu: NavMenu; pathname: string }) {
  const here = menu.items.some((item) => isCurrent(pathname, item.href));
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild>
        <Button variant="ghost" size="sm" className={cn("group gap-1", here && active)}>
          {menu.label}
          <ChevronDown
            className="size-3.5 text-muted-foreground transition-transform duration-150 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
            aria-hidden
          />
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="start"
          sideOffset={8}
          className="z-50 w-72 border-2 border-foreground bg-popover p-1 text-[13px] shadow-[4px_4px_0_var(--foreground)]"
        >
          {menu.items.map((item) => (
            <DropdownMenu.Item key={item.href} asChild>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="flex flex-col gap-0.5 px-3 py-2 outline-none data-highlighted:bg-bg-secondary aria-[current=page]:bg-bg-secondary"
              >
                <span className="font-medium">{item.label}</span>
                {item.description && <span className="text-xs text-muted-foreground">{item.description}</span>}
              </Link>
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
