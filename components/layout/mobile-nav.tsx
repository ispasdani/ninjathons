"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { DropdownMenu } from "radix-ui";
import { Fragment } from "react";

import { Button } from "@/components/ui/button";

import { isMenu, NAV, type NavLink } from "./nav-links";

const itemClass = "flex h-9 items-center rounded-sm px-3 outline-none data-highlighted:bg-bg-secondary";

function Item({ link }: { link: NavLink }) {
  return (
    <DropdownMenu.Item asChild>
      <Link href={link.href} className={itemClass}>
        {link.label}
      </Link>
    </DropdownMenu.Item>
  );
}

/** The main nav on phones, where the header has no room for the links. Menus become labelled groups. */
export function MobileNav() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button variant="ghost" size="icon" aria-label="Menu" className="sm:hidden">
          <Menu />
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="start"
          sideOffset={8}
          className="z-50 min-w-52 rounded-md border bg-popover p-1 text-[13px] shadow-overlay"
        >
          {NAV.map((entry, i) =>
            isMenu(entry) ? (
              <Fragment key={entry.label}>
                {i > 0 && <DropdownMenu.Separator className="my-1 h-px bg-border" />}
                <DropdownMenu.Group>
                  <DropdownMenu.Label className="px-3 pt-1.5 pb-1 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
                    {entry.label}
                  </DropdownMenu.Label>
                  {entry.items.map((link) => (
                    <Item key={link.href} link={link} />
                  ))}
                </DropdownMenu.Group>
                {NAV[i + 1] && !isMenu(NAV[i + 1]) && <DropdownMenu.Separator className="my-1 h-px bg-border" />}
              </Fragment>
            ) : (
              <Item key={entry.href} link={entry} />
            ),
          )}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
