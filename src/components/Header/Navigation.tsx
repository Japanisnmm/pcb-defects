"use client";
import { FloatingDock } from "@/components/ui/floating-dock";
import {
  IconHome,
  IconMessageChatbot,
  IconPresentation,
  IconUpload,
} from "@tabler/icons-react";

export default function NavigationMenu() {
  const links = [
    {
      title: "Home",
      icon: (
        <IconHome className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/",
    },
    {
      title: "PCB Detect",
      icon: (
        <IconUpload className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/pcb",
    },
    {
      title: "Dashboard",
      icon: (
        <IconPresentation className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/dashboard",
    },
    {
      title: "Chat Agent",
      icon: (
        <IconMessageChatbot className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/agent",
    },
  ];

  return (
    <div className="fixed bottom-8 left-0 right-0 flex justify-center z-20">
      <FloatingDock items={links} />
    </div>
  );
}
