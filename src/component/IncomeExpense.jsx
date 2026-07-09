import { motion } from "framer-motion";

function IncomeExpense({ transactions, isDark }) {
  const income = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const expense = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  return (
    <div className="row mt-4">
      {/* Income Card */}
      <motion.div
        className="col-md-6 mb-3"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.03 }}
      >
        <div
          className="card shadow-lg border-0"
          style={{
            background: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
            borderRadius: "20px",
            color: "white",
          }}
        >
          <div className="card-body text-center">
            <h5 className="fw-bold">Total Income</h5>
            <h1 className="fw-bold mt-3">₹{income.toLocaleString("en-IN")}</h1>
          </div>
        </div>
      </motion.div>

      {/* Expense Card */}
      {/* Expense Card */}
      <motion.div
        className="col-md-6 mb-3"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.03 }}
      >
        <div
          className="card shadow-lg border-0"
          style={{
            background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
            borderRadius: "20px",
            color: "white",
          }}
        >
          <div className="card-body text-center">
            <h5 className="fw-bold">📉 Total Expense</h5>

            <h1 className="fw-bold mt-3">₹{expense.toLocaleString("en-IN")}</h1>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default IncomeExpense;
