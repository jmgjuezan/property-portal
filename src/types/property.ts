
export type DueStatus = "paid" | "pending" | "overdue";

export interface Due {
  id: string;
  title: string;
  amount: number;
  due_date: string;
  status: DueStatus;
}

export interface Inclusion {
  id: string;
  name: string;
  description: string;
}

export interface Exclusion {
  id: string;
  name: string;
  reason: string;
}

export interface Payment {
  id: string;
  amount: number;
  date: string;
  method: string;
  reference_no: string;
}

export interface PaymentRequest {
  amount: number;
  date: string;
  method: string;
  reference_no: string;
}

export interface ApiErrorResponse {
  detail?: string;
  message?: string;
}

export interface PropertyData {
  dues: Due[];
  inclusions: Inclusion[];
  exclusions: Exclusion[];
  payments: Payment[];
}
