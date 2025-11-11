import './App.css'

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">Voltress Consultancy</div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#approach">Approach</a>
            <a href="#contact" className="cta-button">Get Started</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">Transform Your Business</div>
          <h1 className="hero-title">
            Drive Growth. Build Culture. <span className="highlight">Succeed.</span>
          </h1>
          <p className="hero-subtitle">
            Expert consulting for startups and businesses ready to scale. 
            We help you regain clarity, rebuild structure, and drive sustainable growth.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Start Your Journey</a>
            <a href="#services" className="btn btn-secondary">Our Services</a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">100+</div>
              <div className="stat-label">Businesses Transformed</div>
            </div>
            <div className="stat">
              <div className="stat-number">15+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat">
              <div className="stat-number">98%</div>
              <div className="stat-label">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">About Us</span>
            <h2 className="section-title">About Voltress Consultancy</h2>
            <p className="section-description">
              At Voltress Consultancy, we help businesses that are either just starting or struggling to scale.
            </p>
          </div>
          
          <div className="about-content">
            <div className="about-text">
              <p>
                Whether you're a startup founder, a small business owner, or the leader of an established company facing losses — 
                we provide the strategic guidance and practical solutions you need to succeed.
              </p>
              <div className="founder-info">
                <div className="founder-name">Abirami Suresh</div>
                <div className="founder-title">Founder & Lead Consultant</div>
              </div>
            </div>
            
            <div className="benefits-grid">
              <div className="benefit-card">
                <div className="benefit-icon">✓</div>
                <h3>Regain Clarity</h3>
                <p>Clear vision and strategic direction for your business</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">🏗</div>
                <h3>Rebuild Structure</h3>
                <p>Strong operational frameworks and systems</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">📈</div>
                <h3>Drive Growth</h3>
                <p>Sustainable growth strategies that deliver results</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Businesses Struggle */}
      <section className="section struggle-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">The Challenge</span>
            <h2 className="section-title">Why Many Businesses Struggle</h2>
            <p className="section-description highlight">
              Not because their ideas are bad, but because their foundation needs strengthening.
            </p>
          </div>
          
          <div className="struggle-grid">
            <div className="struggle-card">
              <div className="struggle-number">01</div>
              <h3>Weak Systems</h3>
              <p>Inefficient processes and lack of scalable infrastructure</p>
            </div>
            <div className="struggle-card">
              <div className="struggle-number">02</div>
              <h3>Unclear Financials</h3>
              <p>Lack of financial visibility and strategic planning</p>
            </div>
            <div className="struggle-card">
              <div className="struggle-number">03</div>
              <h3>Unaligned Culture</h3>
              <p>Team misalignment and unclear organizational values</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Services</span>
            <h2 className="section-title">What We Do</h2>
            <p className="section-description">
              Practical and customized consulting, tailored to your stage of business.
            </p>
          </div>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">📋</div>
              <h3>Business Planning</h3>
              <p>Creating lean, actionable business plans that guide your growth</p>
            </div>
            <div className="service-card">
              <div className="service-icon">💡</div>
              <h3>Financial Strategy</h3>
              <p>Setting up comprehensive financial strategies and controls</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🏗️</div>
              <h3>System Design</h3>
              <p>Redesigning internal systems for efficiency and scalability</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🧬</div>
              <h3>Culture Building</h3>
              <p>Building strong, aligned company culture that drives performance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section id="approach" className="section approach-section">
        <div className="container">
          <div className="approach-content">
            <div className="approach-text">
              <span className="section-label">Our Promise</span>
              <h2 className="section-title">Strategy. Structure. Momentum.</h2>
              <p className="section-description">
                If you're launching something bold, or trying to fix what's broken, 
                Voltress gives you the foundation you need to succeed with purpose.
              </p>
              <div className="approach-points">
                <div className="approach-point">
                  <div className="point-icon">✓</div>
                  <div>
                    <h4>Customized Solutions</h4>
                    <p>Tailored strategies for your unique business needs</p>
                  </div>
                </div>
                <div className="approach-point">
                  <div className="point-icon">✓</div>
                  <div>
                    <h4>Proven Methodology</h4>
                    <p>Time-tested frameworks that deliver results</p>
                  </div>
                </div>
                <div className="approach-point">
                  <div className="point-icon">✓</div>
                  <div>
                    <h4>Ongoing Support</h4>
                    <p>Continuous guidance through your transformation</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="approach-visual">
              <div className="visual-card">
                <div className="visual-item">Strategy</div>
                <div className="visual-item">Structure</div>
                <div className="visual-item">Momentum</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Transform Your Business?</h2>
            <p className="cta-description">
              Let's discuss how Voltress Consultancy can help you achieve your goals.
            </p>
            <a href="mailto:contact@voltressconsultancy.com" className="btn btn-primary btn-large">
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Voltress Consultancy</h3>
              <p>Drive Growth. Build Culture. Succeed.</p>
            </div>
            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li>Business Planning</li>
                <li>Financial Strategy</li>
                <li>System Design</li>
                <li>Culture Building</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact</h4>
              <p>Email: contact@voltressconsultancy.com</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Voltress Consultancy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App