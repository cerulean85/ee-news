"use client";

import { LogOut } from "lucide-react";
import { signOutAction } from "./actions";
import { DropdownMenuItem } from "@/shared/ui/dropdown-menu";

export function SignOutMenuItem() {
  return (
    <DropdownMenuItem
      onSelect={(e) => {
        e.preventDefault();
        void signOutAction();
      }}
      className="cursor-pointer"
    >
      <LogOut className="mr-2 h-4 w-4" />
      로그아웃
    </DropdownMenuItem>
  );
}
