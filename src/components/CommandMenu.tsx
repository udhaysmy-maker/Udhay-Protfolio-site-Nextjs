"use client";

import { useEffect } from "react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command";
import { NAV_LINKS, PROJECTS, BRAND } from "@/data/portfolio";
import { ArrowUpRight, Mail, Github, Linkedin, MessageCircle, Calendar, Download } from "lucide-react";

export default function CommandMenu({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const go = (href: string) => {
    setOpen(false);
    if (href.startsWith("#")) {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.open(href, "_blank");
    }
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search sections, projects, or contact…" data-testid="command-input" />
      <CommandList>
        <CommandEmpty>Nothing matched.</CommandEmpty>
        <CommandGroup heading="Navigate">
          {NAV_LINKS.map((n) => (
            <CommandItem key={n.href} onSelect={() => go(n.href)} data-testid={`cmd-nav-${n.label.toLowerCase()}`}>
              <ArrowUpRight className="mr-2" size={14} /> {n.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Projects">
          {PROJECTS.map((p) => (
            <CommandItem key={p.id} onSelect={() => go("#work")} data-testid={`cmd-project-${p.id}`}>
              {p.name} <span className="ml-auto text-xs text-zinc-500">{p.year}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Contact">
          <CommandItem onSelect={() => go(`mailto:${BRAND.email}`)}><Mail className="mr-2" size={14} /> Email</CommandItem>
          <CommandItem onSelect={() => go(BRAND.linkedin)}><Linkedin className="mr-2" size={14} /> LinkedIn</CommandItem>
          <CommandItem onSelect={() => go(BRAND.github)}><Github className="mr-2" size={14} /> GitHub</CommandItem>
          <CommandItem onSelect={() => go(BRAND.whatsapp)}><MessageCircle className="mr-2" size={14} /> WhatsApp</CommandItem>
          <CommandItem onSelect={() => go(BRAND.calendly)}><Calendar className="mr-2" size={14} /> Book Calendly</CommandItem>
          <CommandItem onSelect={() => go(BRAND.resume)}><Download className="mr-2" size={14} /> Download Resume</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
