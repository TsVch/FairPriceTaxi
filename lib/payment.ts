export interface PaymentResult { id: string; status: "authorized" | "captured"; amount: number; provider: "MockCoopPay"; }
export class MockPaymentGateway {
  async authorize(amount: number): Promise<PaymentResult> { return { id: `pay_${crypto.randomUUID()}`, status: "authorized", amount, provider: "MockCoopPay" }; }
  async capture(paymentId: string, amount: number): Promise<PaymentResult> { return { id: paymentId, status: "captured", amount, provider: "MockCoopPay" }; }
}
export const paymentGateway = new MockPaymentGateway();
