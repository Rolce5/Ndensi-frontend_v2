import { RoleId } from "@/types/role-id"
import { ROLE_META } from "./data"
import { Tone } from "@/types"

export const roleTone = (r: RoleId): Tone => {
  const kind = ROLE_META[r].kind

  return kind === "water"
    ? "water"
    : kind === "waste"
      ? "waste"
      : kind === "logi"
        ? "gold"
        : "neutral"
}

export const roleIcon: Record<RoleId, string> = {
  CUSTOMER: "UserRound",
  WATER_PROVIDER: "Droplets",
  ORGANIZATION: "Building2",
  WASTE_PRODUCER: "Package",
  RECYCLER: "Recycle",
  PROCESSOR: "Factory",
  TRANSPORTER: "Truck",
  KIOSK_AGENT: "Store",
  ADMIN: "ShieldCheck",
  ANALYTICS: "ChartLine",
}

export const roleDesc: Record<RoleId, string> = {
  CUSTOMER: "Order water, track deliveries",
  WATER_PROVIDER: "Manage offerings and requests",
  ORGANIZATION: "Staff, services and insights",
  WASTE_PRODUCER: "List and sell your waste",
  RECYCLER: "Source recyclable materials",
  PROCESSOR: "Source materials to process",
  TRANSPORTER: "Take delivery and pickup jobs",
  KIOSK_AGENT: "Assist customers in person",
  ADMIN: "Verifications, support, audit",
  ANALYTICS: "Read-only sector indicators",
}