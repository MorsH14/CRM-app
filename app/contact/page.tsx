"use client"

import { useState, useMemo } from "react"
import { Sidebar } from "@/components/Sidebar"
import { Header } from "@/components/Header"
import { KpiCard } from "@/components/KpiCard"
import { SearchFilter } from "@/components/SearchFilter"
import { ContactTable } from "@/components/ContactTable"
import { AddContactModal } from "@/components/AddContactModal"
import { mockContacts, type Contact } from "@/data/contacts"
import { Activity, Users, DollarSign } from "lucide-react"

export default function ContactPage() {
  const [contacts, setContacts] = useState<Contact[]>(mockContacts)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<"All" | "Active" | "Paused">("All")
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const matchesSearch =
        contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.id.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === "All" || contact.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [contacts, searchQuery, statusFilter])

  const handleAddContact = (newContact: Contact) => {
    setContacts([...contacts, newContact])
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <main className="lg:ml-[260px] p-6 lg:p-8">
        <Header onAddContact={() => setIsModalOpen(true)} />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KpiCard icon={Activity} label="Connections" value="427,296" change="+12%" isPositive={true} />
          <KpiCard icon={Users} label="Contacts" value="37,429" change="+42%" isPositive={true} />
          <KpiCard icon={DollarSign} label="Value" value="$82,439" change="+37%" isPositive={true} />
          <KpiCard icon={Users} label="Referrals" value="3,497" change="-17%" isPositive={false} />
        </div>

        {/* Search and Filter */}
        <SearchFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />

        {/* Contact Table */}
        <ContactTable contacts={filteredContacts} />
      </main>

      {/* Add Contact Modal */}
      <AddContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={handleAddContact} />
    </div>
  )
}
