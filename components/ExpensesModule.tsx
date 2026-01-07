import React from "react";
import { CheckCircle2, Clock3, XCircle } from "lucide-react";

export enum ExpenseStatus {
  PENDING = "PENDING",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED"
}

export type Expense = {
  id: string;
  title: string;
  amount: number;
  currency?: string;
  status: ExpenseStatus;
  createdAt?: string;
};

type Props = {
  items?: Expense[];
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
};

function formatMoney(amount: number, currency: string) {
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency
    }).format(amount);
  } catch {
    // fallback if currency code is invalid/missing
    return `${amount.toFixed(2)} ${currency}`;
  }
}

function StatusBadge({ status }: { status: ExpenseStatus }) {
  const config: Record<ExpenseStatus, { color: string; bg: string; Icon: React.ElementType; label: string }> = {
    [ExpenseStatus.PENDING]:  { color: "#fbbf24", bg: "rgba(251,191,36,0.12)", Icon: Clock3,      label: "Pending" },
    [ExpenseStatus.APPROVED]: { color: "#22c55e", bg: "rgba(34,197,94,0.12)",  Icon: CheckCircle2, label: "Approved" },
    [ExpenseStatus.REJECTED]: { color: "#fb7185", bg: "rgba(251,113,133,0.12)",Icon: XCircle,     label: "Rejected" }
  };

  const fallback = { color: "#94a3b8", bg: "rgba(148,163,184,0.12)", Icon: Clock3, label: String(status) };
  const { color, bg, Icon, label } = config[status] ?? fallback;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 10px",
        borderRadius: 999,
        background: bg,
        color,
        border: `1px solid ${color}33`,
        fontSize: 12,
        fontWeight: 600
      }}
    >
      <Icon size={16} />
      {label}
    </span>
  );
}

export function ExpensesModule({ items, onApprove, onReject }: Props) {
  const data: Expense[] = items ?? [
    { id: "exp_1", title: "Office supplies", amount: 120, currency: "USD", status: ExpenseStatus.PENDING },
    { id: "exp_2", title: "Taxi", amount: 35, currency: "USD", status: ExpenseStatus.APPROVED },
    { id: "exp_3", title: "Client dinner", amount: 210, currency: "USD", status: ExpenseStatus.REJECTED }
  ];

  return (
    <div style={{ padding: 16, borderRadius: 16, border: "1px solid #1f2937" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <h2 style={{ margin: 0, fontSize: 18 }}>Expenses</h2>
        <div style={{ opacity: 0.8, fontSize: 12 }}>Module</div>
      </div>

      <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
        {data.map((e) => {
          const currency = e.currency || "USD";
          const money = formatMoney(e.amount, currency);

          return (
            <div
              key={e.id}
              style={{
                padding: 12,
                borderRadius: 14,
                border: "1px solid #111827",
                background: "rgba(15,23,42,0.35)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 700 }}>{e.title}</div>
                  <div style={{ fontSize: 12, opacity: 0.8 }}>{money}</div>
                </div>
                <StatusBadge status={e.status} />
              </div>

              {(onApprove || onReject) && (
                <div style={{ marginTop: 10, display: "flex", gap: 10, justifyContent: "flex-end", flexWrap: "wrap" }}>
                  {onApprove && (
                    <button
                      onClick={() => onApprove(e.id)}
                      disabled={e.status !== ExpenseStatus.PENDING}
                      style={{
                        padding: "8px 12px",
                        borderRadius: 12,
                        border: "1px solid #16a34a55",
                        background: "#16a34a22",
                        cursor: "pointer"
                      }}
                    >
                      Approve
                    </button>
                  )}
                  {onReject && (
                    <button
                      onClick={() => onReject(e.id)}
                      disabled={e.status !== ExpenseStatus.PENDING}
                      style={{
                        padding: "8px 12px",
                        borderRadius: 12,
                        border: "1px solid #fb718555",
                        background: "#fb718522",
                        cursor: "pointer"
                      }}
                    >
                      Reject
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ExpensesModule;
