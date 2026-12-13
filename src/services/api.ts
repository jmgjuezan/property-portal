
import type {
  Due,
  Inclusion,
  Exclusion,
  Payment,
  PaymentRequest,
  ApiErrorResponse,
} from "../types/property";

const API_BASE_URL = import.meta.env.MODE === "test"
  ? ""
  : (
  import.meta.env.VITE_API_BASE_URL ||
  "https://property-be-ktx4.onrender.com"
  ).replace(/\/+$/, "");

async function request<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const controller = new AbortController();
  const timeout = window.setTimeout(
    () => controller.abort(),
    60000,
  );

  try {
    const response = await fetch(
      `${API_BASE_URL}${endpoint}`,
      {
        ...options,
        signal: controller.signal,
        headers: {
          Accept: "application/json",
          ...(options.body
            ? { "Content-Type": "application/json" }
            : {}),
          ...options.headers,
        },
      },
    );

    if (!response.ok) {
      let message = `Request failed (${response.status})`;

      try {
        const error: ApiErrorResponse = await response.json();
        message = error.detail || error.message || message;
      } catch {
        // Keep the HTTP status message.
      }

      throw new Error(message);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error(
        "The server is taking too long to respond. Please try again.",
      );
    }

    if (error instanceof TypeError) {
      throw new Error(
        "Unable to connect to the server. Check your connection and try again.",
      );
    }

    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
}

export const propertyApi = {
  getDues: (): Promise<Due[]> =>
    request<Due[]>("/api/v1/public/dues"),

  getInclusions: (): Promise<Inclusion[]> =>
    request<Inclusion[]>("/api/v1/public/inclusions"),

  getExclusions: (): Promise<Exclusion[]> =>
    request<Exclusion[]>("/api/v1/public/exclusions"),

  getPayments: (): Promise<Payment[]> =>
    request<Payment[]>("/api/v1/public/payments"),

  createPayment: (payload: PaymentRequest): Promise<Payment> =>
    request<Payment>("/api/v1/public/payments", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

};
