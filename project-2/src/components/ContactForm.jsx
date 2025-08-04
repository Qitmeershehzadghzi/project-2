// ContactForm.js
import React, { useState } from 'react';
import Button from './Button';
import { MdMessage, MdCall } from "react-icons/md";
import { IoMail } from "react-icons/io5";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleClick = (buttonName) => {
    console.log(buttonName);
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  return (
    <div className="contact-container">
      {/* Buttons */}
      <div className="buttons-section">
        <Button text='VIA SUPPORT CHAT' icon={<MdMessage />} onClick={() => handleClick("VIA SUPPORT CHAT")} />
        <Button text='VIA CALL' icon={<MdCall />} onClick={() => handleClick("VIA CALL")} />
      </div>

      <div className="email-section">
        <Button text='VIA EMAIL FORM' icon={<IoMail />} onClick={() => handleClick("VIA EMAIL FORM")} />
      </div>

      {/* Form */}
      <div className="content-section">
        <div className="form-container">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                placeholder="Enter your full name" 
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                placeholder="Enter your email address" 
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                name="message" 
                placeholder="Write your message here..." 
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Submit Message</button>
          </form>
        </div>

        <div className="image-section">
          <img src="Service 24_7-pana 1.svg" alt="24/7 Customer Service Support" />
        </div>
      </div>
    </div>
  );
}
