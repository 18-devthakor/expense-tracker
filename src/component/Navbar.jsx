import React from 'react'

const Navbar = ({isDark}) => {
  return(
    <nav className={`navbar ${
      isDark
        ? "navbar-dark bg-dark"
        : "navbar-dark bg-primary"
    }`}>
      
      <div className="container">
        <span className="navbar-brand mb-0 h1">
          💰 Expense Tracker
        </span>
      </div>
    </nav>
);
}

export default Navbar