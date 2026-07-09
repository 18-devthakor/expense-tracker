import CountUp from "react-countup";
import { motion } from "framer-motion";

function BalanceCard({transactions, isDark}) {

  const balance = transactions.reduce((total, transaction)=>{

    if (transaction.type === "income"){
      return total + transaction.amount;
    }else{
      return total - transaction.amount;
    }

  },0);
  return (
<motion.div
  className={`card shadow-lg border-0 mt-4 ${
  isDark
    ? "bg-dark text-light"
    : "text-white"
}`}
style={{
  background:
    "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  borderRadius: "20px",
}}
    initial={{ opacity: 0, y: -30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    whileHover={{
      scale: 1.03,
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    }}
  >
    <div className="card-body text-center">
        <h5 >💰 Total Balance</h5>
      <h1 className="fw-bold mt-3">
  ₹{balance.toLocaleString("en-IN")}
</h1>
      </div>
    </motion.div>
  );
}
export default BalanceCard;