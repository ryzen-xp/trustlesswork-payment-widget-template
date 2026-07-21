import type { PaymentEscrow } from "@/types/escrow";

export type PaymentWidgetMode = "create" | "existing" | "status";

export type PaymentWidgetNetwork = "testnet" | "mainnet";

export type PaymentWidgetCurrency = "USDC";

export type PaymentWidgetError = {
  code: string;
  message: string;
  details?: string;
};

export type PaymentWidgetCallbacks = {
  onEscrowCreated?: (escrow: PaymentEscrow) => void;
  onDepositStarted?: (escrowId: string) => void;
  onDepositConfirmed?: (txHash: string) => void;
  onDelivered?: (escrowId: string) => void;
  onApproved?: (escrowId: string) => void;
  onReleased?: (txHash: string) => void;
  onError?: (error: PaymentWidgetError) => void;
};

export type PaymentWidgetProps = {
  mode?: PaymentWidgetMode;
  network?: PaymentWidgetNetwork;

  amount?: number;
  currency?: PaymentWidgetCurrency;
  title?: string;
  description?: string;
  externalReference?: string;

  payerAddress?: string;
  receiverAddress?: string;
  milestoneMarkerAddress?: string;
  approverAddress?: string;
  releaseSignerAddress?: string;
  platformAddress?: string;

  platformFeeBps?: number;
  trustlessWorkFeeBps?: number;

  escrowId?: string;
  readOnly?: boolean;

  metadata?: Record<string, string>;

  callbacks?: PaymentWidgetCallbacks;
};

export type CreatePaymentEscrowInput = Pick<
  PaymentWidgetProps,
  | "amount"
  | "currency"
  | "title"
  | "description"
  | "externalReference"
  | "payerAddress"
  | "receiverAddress"
  | "milestoneMarkerAddress"
  | "approverAddress"
  | "releaseSignerAddress"
  | "platformAddress"
  | "platformFeeBps"
  | "trustlessWorkFeeBps"
  | "network"
  | "metadata"
>;
