function DashboardStats({ transactions }) {
  const totalTransactions = transactions.length;

  const expenseTransactions = transactions.filter(
    (transaction) => transaction.type === "expense"
  );

  const incomeTransactions = transactions.filter(
    (transaction) => transaction.type === "income"
  );

  const averageExpense =
    expenseTransactions.length > 0
      ? expenseTransactions.reduce(
          (total, transaction) => total + Number(transaction.amount),
          0
        ) / expenseTransactions.length
      : 0;

  const highestExpense =
    expenseTransactions.length > 0
      ? Math.max(
          ...expenseTransactions.map((transaction) =>
            Number(transaction.amount)
          )
        )
      : 0;

  const highestIncome =
    incomeTransactions.length > 0
      ? Math.max(
          ...incomeTransactions.map((transaction) =>
            Number(transaction.amount)
          )
        )
      : 0;

  return (
    <div className="mt-5">
      <h2 className="text-center mb-4">
        📊 Dashboard Statistics
      </h2>

      <div className="row g-3">

        <div className="col-md-3">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center">
              <h5>📜 Total Transactions</h5>
              <h2 className="text-primary mt-4">
                {totalTransactions}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center">
              <h5>📊 Average Expense</h5>
              <h2 className="text-warning mt-4">
                ₹{Math.round(averageExpense).toLocaleString("en-IN")}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center">
              <h5>💸 Highest Expense</h5>
              <h2 className="text-danger mt-4">
                ₹{highestExpense.toLocaleString("en-IN")}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center">
              <h5>🏆 Highest Income</h5>
              <h2 className="text-success mt-4">
                ₹{highestIncome.toLocaleString("en-IN")}
              </h2>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default DashboardStats;