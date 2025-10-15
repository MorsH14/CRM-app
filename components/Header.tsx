"use client"

import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

interface HeaderProps {
  onAddContact: () => void
}

export function Header({ onAddContact }: HeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Oilà, Larry!</h1>
        <p className="text-muted-foreground">
          Here's an overview of your contacts. Manage or create new ones with ease!
        </p>
      </div>
      <Button
        onClick={onAddContact}
        className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 py-2 font-medium transition-all hover:brightness-110 shrink-0"
      >
        <Plus size={18} className="mr-2" />
        Add Contact
      </Button>
    </div>
  )
}
