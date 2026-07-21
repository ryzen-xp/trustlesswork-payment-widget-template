import type { PaymentEscrowStatus } from "@/types/escrow";

export const PAYMENT_ESCROW_STATUS_LABELS: Record<PaymentEscrowStatus, string> =
  {
    idle: "Ready to start",
    creating_escrow: "Creating escrow",
    awaiting_deposit: "Awaiting payment",
    funded: "Funds secured",
    awaiting_delivery: "Awaiting delivery",
    delivered: "Delivery submitted",
    awaiting_approval: "Awaiting approval",
    approved: "Approved",
    ready_to_release: "Ready to release",
    releasing: "Releasing payment",
    released: "Payment released",
    disputed: "Issue raised",
    cancelled: "Cancelled",
    expired: "Expired",
    error: "Action failed",
  };

export function getPaymentEscrowStatusLabel(
  status: PaymentEscrowStatus,
): string {
  return PAYMENT_ESCROW_STATUS_LABELS[status];
}
