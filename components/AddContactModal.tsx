"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Contact } from "@/data/contacts"

interface AddContactModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (contact: Contact) => void
}

export function AddContactModal({ isOpen, onClose, onAdd }: AddContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    referral: "",
    value: "",
  })

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newContact: Contact = {
      id: `CNT-${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
      name: formData.name,
      status: "Active",
      location: formData.location,
      verified: false,
      referral: Number.parseInt(formData.referral) || 0,
      value: formData.value.startsWith("$") ? formData.value : `$${formData.value}`,
      avatarUrl: `/placeholder.svg?height=40&width=40&query=${encodeURIComponent(formData.name)}`,
    }

    onAdd(newContact)
    setFormData({ name: "", location: "", referral: "", value: "" })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-lg w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">Add New Contact</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-secondary border border-border rounded-lg px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Location</label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full bg-secondary border border-border rounded-lg px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="London, UK"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Referral Count</label>
            <input
              type="number"
              required
              value={formData.referral}
              onChange={(e) => setFormData({ ...formData, referral: e.target.value })}
              className="w-full bg-secondary border border-border rounded-lg px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Value</label>
            <input
              type="text"
              required
              value={formData.value}
              onChange={(e) => setFormData({ ...formData, value: e.target.value })}
              className="w-full bg-secondary border border-border rounded-lg px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="$10,000"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 bg-secondary border-border hover:bg-muted text-foreground"
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
              Add Contact
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
