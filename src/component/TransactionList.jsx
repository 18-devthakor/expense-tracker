import React from "react";

const TransactionList = ({
  transactions,
  deleteTransaction,
  startEditing,
  isDark,
  searchTerm,
}) => {
  return (
    <div className="mt-4">
      <h3 className="mb-4">Transaction History</h3>

      {transactions.length === 0 ? (
        <div
          className={`text-center p-5 rounded shadow-sm ${
            isDark ? "bg-secondary text-light" : "bg-white text-dark"
          }`}
        >
          <div style={{ fontSize: "70px" }}>📭</div>

          <h3 className="fw-bold mt-3">No transactions yet</h3>

          <p className={isDark ? "text-light" : "text-muted"}>
            Add your first transaction to start tracking your income and
            expenses.
          </p>
        </div>
      ) : (
        <div className="row justify-content-center">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="col-lg-6 col-md-6 col-12 mb-4">
              <div
                className={`card shadow-sm h-100 ${
                  isDark ? "bg-secondary text-light" : "bg-white text-dark"
                }`}
              >
                <div className="card-body text-center">
                  <h5 className="fw-bold">{transaction.title}</h5>

                  <h4
                    className={
                      transaction.type === "income"
                        ? "text-success"
                        : "text-danger"
                    }
                  >
                    ₹{Number(transaction.amount).toLocaleString("en-IN")}
                  </h4>

                  <div className="mb-2">
                    <span
                      className={`badge ${
                        transaction.type === "income"
                          ? "bg-success"
                          : "bg-danger"
                      }`}
                    >
                      {transaction.type}
                    </span>

                    <span className="badge bg-info ms-2">
                      {transaction.category}
                    </span>
                  </div>

                  <p className={isDark ? "text-light mb-3" : "text-muted mb-3"}>
                    📅{" "}
                    {new Date(transaction.date).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>

                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => startEditing(transaction)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteTransaction(transaction.id)}
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionList;
