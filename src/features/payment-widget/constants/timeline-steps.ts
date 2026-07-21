import type { PaymentEscrowStatus } from "@/types/escrow";

export type PaymentTimelineStepId =
  | "created"
  | "funded"
  | "delivered"
  | "approved"
  | "released";

export type PaymentTimelineStep = {
  id: PaymentTimelineStepId;
  label: string;
  activeStatuses: readonly PaymentEscrowStatus[];
  completedStatuses: readonly PaymentEscrowStatus[];
};

export const PAYMENT_TIMELINE_STEPS: readonly PaymentTimelineStep[] = [
  {
    id: "created",
    label: "Created",
    activeStatuses: ["creating_escrow", "awaiting_deposit"],
    completedStatuses: [
      "funded",
      "awaiting_delivery",
      "delivered",
      "awaiting_approval",
      "approved",
      "ready_to_release",
      "releasing",
      "released",
    ],
  },
  {
    id: "funded",
    label: "Funded",
    activeStatuses: ["funded", "awaiting_delivery"],
    completedStatuses: [
      "delivered",
      "awaiting_approval",
      "approved",
      "ready_to_release",
      "releasing",
      "released",
    ],
  },
  {
    id: "delivered",
    label: "Delivered",
    activeStatuses: ["delivered", "awaiting_approval"],
    completedStatuses: ["approved", "ready_to_release", "releasing", "released"],
  },
  {
    id: "approved",
    label: "Approved",
    activeStatuses: ["approved", "ready_to_release"],
    completedStatuses: ["releasing", "released"],
  },
  {
    id: "released",
    label: "Released",
    activeStatuses: ["releasing"],
    completedStatuses: ["released"],
  },
] as const;
