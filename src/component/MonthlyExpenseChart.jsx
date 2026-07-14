import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function MonthlyExpenseChart({ transactions }) {
  const chartData = transactions.reduce((acc, transaction) => {
    const month = new Date(transaction.date).toLocaleString("default", {
      month: "short",
    });

    const existing = acc.find((item) => item.month === month);

    if (existing) {
      if (transaction.type === "income") {
        existing.income += Number(transaction.amount);
      } else {
        existing.expense += Number(transaction.amount);
      }
    } else {
      acc.push({
        month: month,
        income: transaction.type === "income" ? Number(transaction.amount) : 0,
        expense:
          transaction.type === "expense" ? Number(transaction.amount) : 0,
      });
    }

    return acc;
  }, []);

  return (
    <div className="card shadow mt-4">
      <div className="card-body">
        <h3 className="text-center mb-4">📊 Monthly Income vs Expense</h3>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chartData} barCategoryGap="50%">
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="income"
              name="Income"
              fill="#22c55e"
              radius={[8, 8, 0, 0]}
              barSize={50}
            />

            <Bar
              dataKey="expense"
              name="Expense"
              fill="#ef4444"
              radius={[8, 8, 0, 0]}
              barSize={50}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>    
  );
}
export default MonthlyExpenseChart;
