import React from "react";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

const ContactBtn = ({ project }) => {
  return (
    <div className="contact-floating-btn">
      <a
        href={`https://wa.me/${project.Whatsapp_no}`} // replace with dynamic mobile
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
        aria-label="Chat with us on WhatsApp"
      >
        <FaWhatsapp size={22} />
      </a>

      <a
        href={`tel:${project.Mobile}`}
        className="call-btn"
        aria-label="Call us"
      >
        <FaPhoneAlt size={22} />
      </a>
    </div>
  );
};

export default ContactBtn;
