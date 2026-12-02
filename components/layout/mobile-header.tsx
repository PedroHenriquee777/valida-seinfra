"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

import { SidebarContent } from "@/components/layout/sidebar-content";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const iconButtonClass =
  "cursor-pointer text-white hover:bg-sidebar-accent hover:text-white";

export function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center bg-sidebar px-4 lg:hidden">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger
          aria-label="Abrir menu"
          render={
            <Button variant="ghost" size="icon-lg" className={iconButtonClass} />
          }
        >
          <Menu aria-hidden="true" className="size-6" />
        </SheetTrigger>

        <SheetContent
          side="left"
          showCloseButton={false}
          className="gap-0 border-sidebar bg-sidebar data-[side=left]:w-72"
        >
          <SheetTitle className="sr-only">Menu principal</SheetTitle>

          <SidebarContent onNavigate={() => setIsOpen(false)} />

          <SheetClose
            aria-label="Fechar menu"
            render={
              <Button
                variant="ghost"
                size="icon"
                className={`absolute top-7 right-2 ${iconButtonClass}`}
              />
            }
          >
            <X aria-hidden="true" />
          </SheetClose>
        </SheetContent>
      </Sheet>
    </header>
  );
}