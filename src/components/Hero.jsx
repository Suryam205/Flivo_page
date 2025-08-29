import React, { useState, useRef } from 'react'
import '../styles/Hero.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone, faLocationDot } from '@fortawesome/free-solid-svg-icons';

function Hero() {
  const [isOpen, setIsOpen] = useState(false)
  const formRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formRef.current && formRef.current.reportValidity()) {
      setIsOpen(true)
    }
  }

  const closeModal = () => {
    setIsOpen(false)
    // Clear all form fields
    if (formRef.current) {
      formRef.current.reset()
    }
  }

  return (
    <section className="hero">
      <div className="hero-container">
        {/* Left block */}
        <div className="left-block">
          <p className="hero-topline">Contact us</p>
          <h1 className="hero-title">Let's Secure Your Business</h1>
          <p className="hero-subtitle">
            Have questions about our services or need a custom security solution? Fill out the form and our team will get back to you within 24 hours.
          </p>
          <p className="hero-info"><FontAwesomeIcon icon={faEnvelope} /> email@example.com</p>
          <p className="hero-info"><FontAwesomeIcon icon={faPhone} /> +1 (555) 000-0000</p>
          <p className="hero-info"><FontAwesomeIcon icon={faLocationDot} /> 123 Sample St, Sydney NSW 2000 AU</p>
        </div>

        {/* Right block (Form) */}
        <div className="right-block">
          <form ref={formRef} onSubmit={handleSubmit} className="hero-form">
            <div className="form-group">
              <label htmlFor="first-name">First name</label>
              <input className="form-input" id="first-name" type="text" placeholder="First name" required />
            </div>
            <div className="form-group">
              <label htmlFor="last-name">Last name</label>
              <input className="form-input" id="last-name" type="text" placeholder="Last name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input className="form-input" id="email" type="email" placeholder="Email" required />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone number</label>
              <input className="form-input" id="phone" type="text" placeholder="Phone number" required />
            </div>

            <div className="form-group">
              <span>Service Type?</span>
              <label><input type="radio" name="service" value="Web Application Security Audits" required /> Web Application Security Audits</label>
              <label><input type="radio" name="service" value="PCI DSS Gap Assessments" required /> PCI DSS Gap Assessments</label>
              <label><input type="radio" name="service" value="Cloud Security Assessments" required /> Cloud Security Assessments</label>
              <label><input type="radio" name="service" value="support" required /> Security Awareness Training</label>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea className='message-input' id="message" placeholder="Message" required></textarea>
            </div>

            <div className="form-group checkbox-group">
              <label><input type="checkbox" required /> I accept the terms</label>
            </div>

            <button type="submit" className="submit-btn">Book your call</button>
          </form>
        </div>
      </div>

      {/* Blue Sphere with Shield */}
      <div className="hero-sphere"></div>

      {isOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card">
            <button className="modal-close" onClick={closeModal} aria-label="Close">×</button>
            <h2 className="modal-title">Let's Secure Your Business</h2>
            <p className="modal-sub">Our team will get back to you within 24 hours.</p>
            <div className="modal-illustrations" aria-hidden="true">
            </div>
            <button className="modal-cta" onClick={closeModal}>Continue</button>
          </div>
        </div>
      )}
    </section>
  )
}

export default Hero
