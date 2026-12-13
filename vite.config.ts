import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const mockData = {
  dues: [
    { id: "due-1", title: "Monthly Association Dues", amount: 3500, due_date: "2026-12-01", status: "paid" },
    { id: "due-2", title: "Water Bill", amount: 820, due_date: "2026-12-15", status: "pending" },
    { id: "due-3", title: "Electricity Bill", amount: 2460, due_date: "2026-11-25", status: "overdue" },
    { id: "due-4", title: "Parking Fee", amount: 1200, due_date: "2026-12-20", status: "pending" },
  ],
  inclusions: [
    { id: "inc-1", name: "Building Security", description: "24/7 lobby and perimeter security" },
    { id: "inc-2", name: "Common Area Maintenance", description: "Cleaning and upkeep of shared spaces" },
    { id: "inc-3", name: "Garbage Collection", description: "Scheduled collection for residents" },
  ],
  exclusions: [
    { id: "exc-1", name: "In-unit Repairs", reason: "Repairs inside the unit are the owner's responsibility" },
    { id: "exc-2", name: "Internet Service", reason: "Residents arrange and pay for their own provider" },
  ],
  payments: [
    { id: "pay-1", amount: 3500, date: "2026-12-02", method: "Bank Transfer", reference_no: "TRX-20261202-1042" },
    { id: "pay-2", amount: 1200, date: "2026-11-18", method: "GCash", reference_no: "GC-88310472" },
    { id: "pay-3", amount: 3500, date: "2026-11-03", method: "Credit Card", reference_no: "CC-55192018" },
  ],
};

function mockApi() {
  return {
    name: "property-api-mock",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const route = req.url?.split("?")[0];
        const collection = route?.match(/^\/api\/v1\/public\/(dues|inclusions|exclusions|payments)$/)?.[1] as keyof typeof mockData | undefined;

        if (!collection) return next();

        res.setHeader("Content-Type", "application/json");
        if (req.method === "GET") {
          res.statusCode = 200;
          res.end(JSON.stringify(mockData[collection]));
          return;
        }

        if (collection === "payments" && req.method === "POST") {
          let body = "";
          for await (const chunk of req) body += chunk;
          try {
            const payload = JSON.parse(body);
            const payment = {
              id: `pay-${Date.now()}`,
              amount: Number(payload.amount),
              date: payload.date,
              method: payload.method,
              reference_no: payload.reference_no,
            };
            mockData.payments.unshift(payment);
            res.statusCode = 201;
            res.end(JSON.stringify(payment));
          } catch {
            res.statusCode = 400;
            res.end(JSON.stringify({ message: "Invalid payment payload" }));
          }
          return;
        }

        res.statusCode = 405;
        res.end(JSON.stringify({ message: "Method not allowed" }));
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === "test" ? [mockApi()] : [])],
}));
