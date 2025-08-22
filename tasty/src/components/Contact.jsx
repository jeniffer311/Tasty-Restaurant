import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact-page">
      <div className="contact-container">
        <h2>Contact Us</h2>
        <p>Email : <a href="mailto:info@tastyhouse.com">info@tastyhouse.com</a></p>
        <p>Phone : <a href="tel:1234567890">123-456-7890</a></p>

        <div className="map-wrapper">
            <iframe
            title='Tasty House Location' 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4290.698654912677!2d77.12807686435227!3d8.278083289278964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05ab2a1b22b0dd%3A0xbb32c0894c7e268c!2sTHE%20TASTY%20HOUSE!5e0!3m2!1sen!2sin!4v1751649328582!5m2!1sen!2sin" 
            allowFullScreen=""
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
