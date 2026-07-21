export type PaymentEscrowFeeConfig = {
  platformFeeBps: number;
  trustlessWorkFeeBps: number;
};

export type PaymentEscrowFeeBreakdown = PaymentEscrowFeeConfig & {
  grossAmount: number;
  platformFeeAmount: number;
  trustlessWorkFeeAmount: number;
  receiverNetAmount: number;
};

export type PaymentEscrowFees = PaymentEscrowFeeConfig & {
  platformFeeAmount?: number;
  trustlessWorkFeeAmount?: number;
  receiverNetAmount?: number;
};
