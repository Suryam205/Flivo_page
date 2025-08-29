import React from 'react'
import '../styles/Testimonial.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faInstagram, faXTwitter, faLinkedin, faYoutube } from '@fortawesome/free-brands-svg-icons'

const Testimonial = () => {
  return (
    <section className="testimonial">
      <div className="testimonial-container">
        <div className="wf-row">
          <div className="wf-logo">
            <span className="wf-icon">W</span>
            Webflow
          </div>
        </div>

        <blockquote className="quote">"Security Council transformed our cybersecurity posture, providing invaluable insights and support that exceeded our expectations."</blockquote>

        <div className="author">
          <div className="avatar" aria-hidden="true">
            <div className="avatar-placeholder">
              <div className="avatar-icon">👤</div>
            </div>
          </div>
          <div className="author-meta">
            <div className="name">John Doe</div>
            <div className="role">CISO, TechCorp</div>
          </div>
        </div>

        <div className="controls">
          <div className="dots">
            <span className="dot is-active" />
            <span className="dot" />
            <span className="dot" />
          </div>
          <button className="arrow" aria-label="Next slide">→</button>
        </div>

        <div className="footer-row">
          <div className="brand">Logo</div>
          <nav className="links">
            <a href="#">Contact Us</a>
            <a href="#">About Us</a>
            <a href="#">Our Services</a>
            <a href="#">Blog Insights</a>
          </nav>
          <div className="icons" aria-label="social links">
            <a className="ico" href="https://flivo.ai/" aria-label="Facebook"><FontAwesomeIcon icon={faFacebook} /></a>
            <a className="ico" href="https://flivo.ai/" aria-label="Instagram"><FontAwesomeIcon icon={faInstagram} /></a>
            <a className="ico" href="https://flivo.ai/" aria-label="Twitter"><FontAwesomeIcon icon={faXTwitter} /></a>
            <a className="ico" href="https://www.linkedin.com/company/flivo-ai/" aria-label="LinkedIn"><FontAwesomeIcon icon={faLinkedin} /></a>
            <a className="ico" href="https://flivo.ai/" aria-label="YouTube"><FontAwesomeIcon icon={faYoutube} /></a>
          </div>
        </div>

        <div className="legal">
          <div className="copy">© 2025 Security Council. All rights reserved.</div>
          <div className="policies">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonial
