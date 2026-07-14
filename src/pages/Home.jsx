import { useState, useEffect } from "react";
import Navbar from "../component/Navbar";
import BalanceCard from "../component/BalanceCard";
import IncomeExpense from "../component/IncomeExpense";
import TransactionForm from "../component/TransactionForm";
import TransactionList from "../component/TransactionList";
import PieChartComponent from "../component/PieChartComponent";
import MonthlyExpenseChart from "../component/MonthlyExpenseChart";
import DashboardStats from "../component/DashboardStats";
import Filterlogic from "../component/Filterlogic";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Home() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  const [editTransaction, setEditTransaction] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  const [filterCategory, setFilterCategory] = useState("all");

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
    toast.success("Transaction added successfully! 🎉");
  };
  const deleteTransaction = (id) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((transaction) => transaction.id !== id),
    );
    toast.error("Transaction deleted successfully! 🗑️");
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
    toast.info("Transaction updated successfully! ✏️");
  };

  const startEditing = (transaction) => {
    setEditTransaction(transaction);
  };

  const toggleDarkMode = () => {
    setIsDark(!isDark);
  };

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesType = filterType === "all" || transaction.type === filterType;

    const matchesCategory =
      filterCategory === "all" || transaction.category === filterCategory;

    return matchesSearch && matchesType && matchesCategory;
  });

  return (
    <div
      className={`min-vh-100 ${
        isDark ? "bg-dark text-light" : "bg-light text-dark"
      }`}
    >
      <ToastContainer position="top-right" autoClose={2500} />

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

      <DashboardStats transactions={transactions} />

      <PieChartComponent transactions={transactions} />

      <MonthlyExpenseChart transactions={transactions} />

      <TransactionForm
        addTransaction={addTransaction}
        updateTransaction={updateTransaction}
        editTransaction={editTransaction}
        isDark={isDark}
      />

      <Filterlogic
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterType={filterType}
        setFilterType={setFilterType}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
      />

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
