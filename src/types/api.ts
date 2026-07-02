export interface ApiError {
  error: true;
  code: string;
  message: string;
}

export interface CheckoutResponse {
  checkoutLink: string;
  orderId: string;
}