import { useState, useEffect } from "react";
import Navbar from "../component/Navbar";
import BalanceCard from "../component/BalanceCard";
import IncomeExpense from "../component/IncomeExpense";
import TransactionForm from "../component/TransactionForm";
import TransactionList from "../component/TransactionList";
import PieChartComponent from "../component/PieChartComponent";
import MonthlyExpenseChart from "../component/MonthlyExpenseChart";

function Home() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  const [editTransaction, setEditTransaction] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
    console.log("Transactions changed:");
  }, [transactions]);

  const addTransaction = (newTransaction) => {
    setTransactions((prevTransactions) => [
      ...prevTransactions,
      newTransaction,
    ]);
  };
  const deleteTransaction = (id) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((transaction) => transaction.id !== id),
    );
  };

  const updateTransaction = (updatedTransaction) => {
    setTransactions((prevTransactions) =>
      prevTransactions.map((transaction) =>
        transaction.id === updatedTransaction.id
          ? updatedTransaction
          : transaction,
      ),
    );
    setEditTransaction(null);
  };

  const startEditing = (transaction) => {
    setEditTransaction(transaction);
  };

  const toggleDarkMode = () => {
    setIsDark(!isDark);
  };

  const filteredTransactions = transactions.filter((transaction) =>
    transaction.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div
      className={`min-vh-100 ${
        isDark ? "bg-dark text-light" : "bg-light text-dark"
      }`}
    >
      <Navbar isDark={isDark} />
      <div className="container mt-5">
        <div className="d-flex justify-content-end mb-3">
          <button
            className={`btn ${isDark ? "btn-light" : "btn-dark"}`}
            onClick={toggleDarkMode}
          >
            {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        <h1 className="text-center">Expense Tracker</h1>
        <h2 className="text-center">Welcome to your Expense Tracker!</h2>
      </div>
      <br></br>
      <BalanceCard transactions={transactions} isDark={isDark} />

      <IncomeExpense transactions={transactions} isDark={isDark} />

      <PieChartComponent transactions={transactions} />
      
<MonthlyExpenseChart transactions={transactions} />

      <TransactionForm  
        addTransaction={addTransaction}
        updateTransaction={updateTransaction}
        editTransaction={editTransaction}
        isDark={isDark}
      />

      <div className="mt-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search Transactions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <TransactionList
        transactions={filteredTransactions}
        deleteTransaction={deleteTransaction}
        startEditing={startEditing}
        isDark={isDark}
      />
    </div>
  );
}

export default Home;
