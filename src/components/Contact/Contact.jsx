
import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

export default function Contact() {
  const formRef = useRef();

  const [form, setForm] = useState({
    user_name: "",
    user_email: "",
    subject: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      await emailjs.sendForm(
        "service_csvsj1k",   // Replace with your Service ID
        "template_3xd3z2b",   // Replace with your Template ID
        formRef.current,
        "Jnp81oK_2iuYgLGHa"   // Replace with your Public Key
      );

      setToast("✔️ Message sent successfully!");

      setForm({
        user_name: "",
        user_email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setToast("❌ Failed to send message!");
    } finally {
      setSending(false);

      setTimeout(() => {
        setToast(null);
      }, 3000);
    }
  };

  return (
    <section id="contact" className="contact-section">
      {toast && <div className="toast">{toast}</div>}

      <h2>Contact</h2>
      <hr className="underline" />

      <p>
        I will read all my emails one by one and I'm not going to let them be
        missed. Send me any message you want and I will reply.
      </p>

      <div className="contact-container">
        {/* Left Side */}
        <div className="contact-left">
          {[
            {
              icon: "fa-map-marker-alt",
              title: "Address",
              val: "3/1, Ramalingaswamy Street, P. Mettupalayam",
            },
            {
              icon: "fa-phone-alt",
              title: "Call Us",
              val: "+91 7904623475",
            },
            {
              icon: "fa-envelope",
              title: "Email Us",
              val: "dhanushmoorthi789@gmail.com",
            },
          ].map((info) => (
            <div className="info-block" key={info.title}>
              <div className="info-icon">
                <i className={`fas ${info.icon}`}></i>
              </div>

              <div>
                <b>{info.title}</b>
                <br />
                <span>{info.val}</span>
              </div>
            </div>
          ))}

          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d4042.798933065789!2d77.566037!3d11.449936000000001!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1781165928548!5m2!1sen!2sin"
            className="map-frame"
            loading="lazy"
          ></iframe>

        </div>

        {/* Right Side Form */}
        <div className="contact-right">
          <form
            ref={formRef}
            id="contact-form"
            onSubmit={handleSubmit}
            autoComplete="off"
          >
            <div className="form-row">
              <div className="form-group">
                <label>
                  <b>Name</b>
                </label>

                <input
                  type="text"
                  name="user_name"
                  placeholder="Your Name"
                  value={form.user_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <b>Email</b>
                </label>

                <input
                  type="email"
                  name="user_email"
                  placeholder="Your Email"
                  value={form.user_email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>
                <b>Subject</b>
              </label>

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>
                <b>Message</b>
              </label>

              <textarea
                name="message"
                placeholder="Write your message..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" disabled={sending}>
              <i className="fas fa-paper-plane"></i>
              {sending ? " Sending..." : " Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}