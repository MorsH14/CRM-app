"use client"

import { useState } from "react"
import type { Contact } from "@/data/contacts"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { MoreVertical, CheckCircle2, XCircle, ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface ContactTableProps {
  contacts: Contact[]
}

type SortField = "name" | "referral" | "value"
type SortDirection = "asc" | "desc"

export function ContactTable({ contacts }: ContactTableProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [sortField, setSortField] = useState<SortField | null>(null)
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")
  const itemsPerPage = 6

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const sortedContacts = [...contacts].sort((a, b) => {
    if (!sortField) return 0

    let aValue: string | number = a[sortField]
    let bValue: string | number = b[sortField]

    if (sortField === "value") {
      aValue = Number.parseInt(a.value.replace(/[$,]/g, ""))
      bValue = Number.parseInt(b.value.replace(/[$,]/g, ""))
    }

    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1
    return 0
  })

  const totalPages = Math.ceil(sortedContacts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedContacts = sortedContacts.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort("name")}
                  className="flex items-center gap-2 hover:text-foreground transition-colors"
                >
                  Name
                  <ArrowUpDown size={14} />
                </button>
              </th>
              <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">ID</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Location</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Verified</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort("referral")}
                  className="flex items-center gap-2 hover:text-foreground transition-colors"
                >
                  Referral
                  <ArrowUpDown size={14} />
                </button>
              </th>
              <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort("value")}
                  className="flex items-center gap-2 hover:text-foreground transition-colors"
                >
                  Value
                  <ArrowUpDown size={14} />
                </button>
              </th>
              <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedContacts.map((contact) => (
              <tr
                key={contact.id}
                className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={contact.avatarUrl || "/placeholder.svg"} />
                      <AvatarFallback>
                        {contact.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-foreground">{contact.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{contact.id}</td>
                <td className="px-6 py-4">
                  <span
                    className={cn(
                      "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium",
                      contact.status === "Active" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {contact.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-foreground">{contact.location}</td>
                <td className="px-6 py-4">
                  {contact.verified ? (
                    <CheckCircle2 className="text-primary" size={18} />
                  ) : (
                    <XCircle className="text-muted-foreground" size={18} />
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-foreground">{contact.referral}</td>
                <td className="px-6 py-4 text-sm font-medium text-foreground">{contact.value}</td>
                <td className="px-6 py-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-secondary">
                        <MoreVertical size={16} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-card border-border text-foreground">
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Edit Contact</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-border">
        {paginatedContacts.map((contact) => (
          <div key={contact.id} className="p-4 hover:bg-secondary/30 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={contact.avatarUrl || "/placeholder.svg"} />
                  <AvatarFallback>
                    {contact.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-foreground">{contact.name}</p>
                  <p className="text-sm text-muted-foreground">{contact.id}</p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-secondary">
                    <MoreVertical size={16} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-card border-border text-foreground">
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                  <DropdownMenuItem>Edit Contact</DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-muted-foreground mb-1">Status</p>
                <span
                  className={cn(
                    "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium",
                    contact.status === "Active" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground",
                  )}
                >
                  {contact.status}
                </span>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Location</p>
                <p className="text-foreground">{contact.location}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Referral</p>
                <p className="text-foreground">{contact.referral}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Value</p>
                <p className="text-foreground font-medium">{contact.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-6 py-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, sortedContacts.length)} of{" "}
            {sortedContacts.length} contacts
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="bg-card border-border hover:bg-secondary text-foreground disabled:opacity-50"
            >
              <ChevronLeft size={16} />
            </Button>
            <span className="text-sm text-foreground px-3">
              {currentPage} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="bg-card border-border hover:bg-secondary text-foreground disabled:opacity-50"
            >
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
