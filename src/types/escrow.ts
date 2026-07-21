import type { PaymentEscrowFees } from "@/types/fees";
import type { PaymentEscrowRoles } from "@/types/roles";

export type PaymentEscrowStatus =
  | "idle"
  | "creating_escrow"
  | "awaiting_deposit"
  | "funded"
  | "awaiting_delivery"
  | "delivered"
  | "awaiting_approval"
  | "approved"
  | "ready_to_release"
  | "releasing"
  | "released"
  | "cancelled"
  | "disputed"
  | "expired"
  | "error";

export type PaymentEvidence = {
  deliveryUrl?: string;
  notes?: string;
  submittedAt?: string;
};

export type PaymentEscrow = {
  escrowId: string;
  externalReference?: string;
  title: string;
  description?: string;
  amount: number;
  currency: "USDC";
  status: PaymentEscrowStatus;
  roles: PaymentEscrowRoles;
  fees: PaymentEscrowFees;
  evidence?: PaymentEvidence;
  createdAt: string;
  updatedAt: string;
};
