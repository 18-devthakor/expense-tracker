import { useState, useEffect } from "react";

function TransactionForm({
  addTransaction,
  editTransaction,
  updateTransaction,
  isDark,
}) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const [type, setType] = useState("income");
  const [category, setCategory] = useState("💼 Salary");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  useEffect(() => {
    if (editTransaction) {
      setTitle(editTransaction.title);
      setAmount(editTransaction.amount);
      setType(editTransaction.type);
      setCategory(editTransaction.category);
      setDate(editTransaction.date);
    } else {
      setTitle("");
      setAmount("");
      setType("income");
      setCategory("💼 Salary");
      setDate(new Date().toISOString().split("T")[0]);
    }
  }, [editTransaction]);

  useEffect(() => {
    if (!editTransaction) {
      if (type === "income") {
        setCategory("💼 Salary");
      } else {
        setCategory("🍔 Food");
      }
    }
  }, [type, editTransaction]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTransactionData = {
      id: editTransaction ? editTransaction.id : Date.now(),
      title,
      amount,
      type,
      category,
      date,
    };

    if (editTransaction) {
      updateTransaction(newTransactionData);
    } else {
      addTransaction(newTransactionData);
    }
    // alert(`Title: ${title}\nAmount: ${amount}\nType: ${type}`);

    setTitle("");
    setAmount("");
    setType("income");
    setCategory("💼 Salary");
    setDate(new Date().toISOString().split("T")[0]);
  };

  const incomeCategories = [
    "💼 Salary",
    "🎁 Bonus",
    "📈 Investment",
    "🎉 Gift",
    " Sales",
    "📦 Other"
  ];

  const expenseCategories = [
    " Rent",
    "🍔 Food",
    "🚗 Transport",
    "🛒 Shopping",
    "💡 Bills",
    "🎬 Entertainment",
    "💊 Health",
    "📦 Others",
  ];

  const categories = type === "income" ? incomeCategories : expenseCategories;

  return (
    <div
      className={`card shadow mt-4 ${isDark ? "bg-secondary text-light" : "bg-white text-dark"}`}
    >
      <div className="card-body">
        <h4 className="mb-4">
          {editTransaction ? "Edit Transaction" : "Add New Transaction"}
        </h4>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Title</label>

            <input
              type="text"
              className={`form-control ${
                isDark ? "bg-dark text-light border-secondary" : ""
              }`}
              placeholder="Enter Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Amount</label>

            <input
              type="number"
              className={`form-control ${
                isDark ? "bg-dark text-light border-secondary" : ""
              }`}
              placeholder="Enter Amount"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              min="1"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Type</label>

            <select
              className={`form-select ${
                isDark ? "bg-dark text-light border-secondary" : ""
              }`}
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Category</label>

            <select
              className={`form-select ${
                isDark ? "bg-dark text-light border-secondary" : ""
              }`}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Date</label>

            <input
              type="date"
              className={`form-control ${
                isDark ? "bg-dark text-light border-secondary" : ""
              }`}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            {editTransaction ? "Update Transaction" : "Add New Transaction"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default TransactionForm;
