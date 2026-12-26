"use client";

import { useState } from "react";

import { CompanyDetails } from "@/components/companies/company-details";
import { CompanyEditForm } from "@/components/companies/company-edit-form";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import type { Company } from "@/types/company";

export function CompanyDetailsDialog({ company }: { company: Company }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  function handleOpenChange(open: boolean) {
    if (open) setIsEditing(false);
    setIsOpen(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger className="cursor-pointer rounded-sm font-bold break-words hover:underline">
        {company.legalName}
      </DialogTrigger>

      <DialogContent>
        {isEditing ? (
          <CompanyEditForm
            company={company}
            onBack={() => setIsEditing(false)}
            onSaved={() => setIsOpen(false)}
          />
        ) : (
          <CompanyDetails company={company} onEdit={() => setIsEditing(true)} />
        )}
      </DialogContent>
    </Dialog>
  );
}
