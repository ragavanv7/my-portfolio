import React, { useState } from 'react';
import '../assets/css/Contact.css';

const Contact = () => {

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const contactData = {
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value
    };

    try {
      setLoading(true);
      setStatus('');

      const response = await fetch(
        'https://my-portfolio-g2sv.onrender.com/api/contacts',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(contactData)
        }
      );

      const result = await response.json();

      if (response.ok) {
        setStatus('Message sent successfully!');
        form.reset();
      } else {
        setStatus(result.message || 'Failed to send message.');
      }

    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('Unable to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section">

      <div className="contact-heading">
        <p>LET'S CONNECT</p>
        <h1>Contact <span>Me</span></h1>
        <h4>
          Have an opportunity or project in mind?
          Feel free to get in touch.
        </h4>
      </div>

      <div className="contact-container">

        {/* Contact Information */}

        <div className="contact-info">

          <h2>Let's Talk</h2>

          <p className="contact-description">
            I'm open to discussing job opportunities,
            collaborations and interesting projects.
          </p>

          <div className="contact-item">
            <div className="contact-icon">✉</div>
            <div>
              <h4>Email</h4>
              <a href="mailto:ragavanvenkatesan2002@gmail.com">
                ragavanvenkatesan2002@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">☎</div>
            <div>
              <h4>Phone</h4>
              <a href="tel:+919345906385">
                +91 9345906385
              </a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <div>
              <h4>Location</h4>
              <p>Chennai, Tamil Nadu</p>
            </div>
          </div>

          <div className="contact-socials">

            <h3>Connect with me</h3>

            <a
              href="https://linkedin.com/in/ragavan-v-a0306429a"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/ragavanv7"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

          </div>

        </div>

        {/* Contact Form */}

        <div className="contact-form-container">

          <h2>Send Me a Message</h2>

          <form onSubmit={handleSubmit}>

            <div className="contact-input-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Your Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="Enter subject"
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Message</label>
              <textarea
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit"
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Message →'}
            </button>

            {status && (
              <p role="status" aria-live="polite">
                {status}
              </p>
            )}

          </form>

        </div>

      </div>

    </section>
  );
};

export default Contact;