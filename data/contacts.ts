export interface Contact {
  id: string
  name: string
  status: "Active" | "Paused"
  location: string
  verified: boolean
  referral: number
  value: string
  avatarUrl: string
}

export const mockContacts: Contact[] = [
  {
    id: "CNT-001",
    name: "Liam O'Connor",
    status: "Active",
    location: "London, UK",
    verified: true,
    referral: 45,
    value: "$23,800",
    avatarUrl: "/professional-man.jpg",
  },
  {
    id: "CNT-002",
    name: "Amelia Brown",
    status: "Paused",
    location: "Berlin, DE",
    verified: false,
    referral: 12,
    value: "$12,500",
    avatarUrl: "/professional-woman-diverse.png",
  },
  {
    id: "CNT-003",
    name: "Noah Martinez",
    status: "Active",
    location: "Madrid, ES",
    verified: true,
    referral: 78,
    value: "$45,200",
    avatarUrl: "/professional-man-2.png",
  },
  {
    id: "CNT-004",
    name: "Olivia Johnson",
    status: "Active",
    location: "Paris, FR",
    verified: true,
    referral: 34,
    value: "$18,900",
    avatarUrl: "/professional-woman-2.png",
  },
  {
    id: "CNT-005",
    name: "Ethan Williams",
    status: "Paused",
    location: "Amsterdam, NL",
    verified: false,
    referral: 8,
    value: "$9,300",
    avatarUrl: "/professional-man-3.png",
  },
  {
    id: "CNT-006",
    name: "Sophia Davis",
    status: "Active",
    location: "Rome, IT",
    verified: true,
    referral: 56,
    value: "$31,400",
    avatarUrl: "/professional-woman-3.png",
  },
  {
    id: "CNT-007",
    name: "Lucas Garcia",
    status: "Active",
    location: "Barcelona, ES",
    verified: true,
    referral: 92,
    value: "$52,100",
    avatarUrl: "/professional-man-4.jpg",
  },
  {
    id: "CNT-008",
    name: "Isabella Rodriguez",
    status: "Paused",
    location: "Lisbon, PT",
    verified: false,
    referral: 15,
    value: "$11,200",
    avatarUrl: "/professional-woman-4.jpg",
  },
]
