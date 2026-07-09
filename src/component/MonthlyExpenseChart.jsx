import React from "react";
import { BarChart, Bar,XAxis,YAxis,Tooltip,CartesianGrid,ResponsiveContainer } from "recharts";


function MonthlyExpenseChart ({transactions}){
    const expenseTransactions= transactions.filter((transaction) => transaction.type ==="expense");

    const chartData = expenseTransactions.reduce((acc, transaction) => {
  const month = new Date(transaction.date).toLocaleString("default", {
    month: "short",
  });

  const existing = acc.find((item) => item.month === month);

  if (existing) {
    existing.amount += transaction.amount;
  } else {
    acc.push({
      month,
      amount: transaction.amount,
    });
  }

  return acc;
}, []);

return (
  <div className="card shadow mt-4">
    <div className="card-body">
      <h3 className="text-center mb-4">
        📅 Monthly Expenses
      </h3>

    <ResponsiveContainer width="100%" height={350}>
  <BarChart
    data={chartData}
    barCategoryGap="50%"
  >
    <CartesianGrid strokeDasharray="3 3" />

    <XAxis dataKey="month" />

    <YAxis />

    <Tooltip />

    <Bar
      dataKey="amount"
      fill="#4f46e5"
      radius={[8, 8, 0, 0]}
      barSize={60}
    />
  </BarChart>
</ResponsiveContainer>
    </div>
  </div>
);
}
export default MonthlyExpenseChart;