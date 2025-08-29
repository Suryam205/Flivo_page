import React, { useState } from 'react'
import '../styles/Navbar.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {  faPhone } from '@fortawesome/free-solid-svg-icons';

function Navbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false)

  const toggleServices = () => {
    setIsServicesOpen(!isServicesOpen)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">Logo</div>
        
        <div className="navbar-center">
          <div className="navbar-links">
            <a href="#home">Home</a>
            <div className="dropdown">
              <button 
                className="dropdown-toggle" 
                onClick={toggleServices}
                onMouseEnter={() => setIsServicesOpen(true)}
              >
                Services
                <span className="dropdown-arrow">▼</span>
              </button>
              {isServicesOpen && (
                <div 
                  className="dropdown-menu"
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <a href="#security-audits">Security Audits</a>
                  <a href="#compliance">Compliance</a>
                </div>
              )}
            </div>
            <a href="#blogs">Blogs</a>
          </div>
        </div>

        <div className="navbar-right">
          <button className="navbar-btn"><FontAwesomeIcon icon={faPhone} />  Contact us</button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
