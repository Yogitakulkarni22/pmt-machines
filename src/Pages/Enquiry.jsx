import React, { useState } from "react";
import { auth } from "../firebase";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import emailjs from "@emailjs/browser";
import "./Enquiry.css";

export default function Enquiry({ onSuccess, catalogue }) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    country: "",
    state: "",
    city: "",
    location: "",
    contact: "",
    otp: "",
    email: "",
     message: "",   // ✅ Added
  });

  const [otpSent, setOtpSent] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function updateField(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          to_email: "mca25.yogitakulkarni@asmedu.org",
          ...form,
          otp_status: isVerified ? "Verified" : "Skipped",
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setMessage("Enquiry submitted successfully!");

      // 🔥 AUTO DOWNLOAD CATALOGUE
      if (catalogue) {
        const link = document.createElement("a");
        link.href = catalogue;
        link.download = "Catalogue.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      // 🔥 CLOSE POPUP AFTER SUCCESS
      if (onSuccess) onSuccess();

      // Reset form
      setForm({
        name: "",
        company: "",
        country: "",
        state: "",
        city: "",
        location: "",
        contact: "",
        otp: "",
        email: "",
         message: "",   // ✅ Added
      });

    } catch (err) {
      setMessage("Email sending failed: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h2>Download Brochure</h2>

<form className="enquiry-form" onSubmit={handleSubmit}>

  {/* ---------- ROW 1 ---------- */}
  <div className="row">
    <div className="field">
      <input
        name="name"
        value={form.name}
        onChange={updateField}
        required
        placeholder=" "   // needed to hide label on typing
      />
      <label>Name *</label>
    </div>

    <div className="field">
      <input
        name="company"
        value={form.company}
        onChange={updateField}
        required
        placeholder=" "
      />
      <label>Company *</label>
    </div>
  </div>

  {/* ---------- ROW 2 ---------- */}
  <div className="row">
    <div className="field">
      <input
        name="country"
        value={form.country}
        onChange={updateField}
        required
        placeholder=" "
      />
      <label>Country *</label>
    </div>

    <div className="field">
      <input
        name="state"
        value={form.state}
        onChange={updateField}
        required
        placeholder=" "
      />
      <label>State *</label>
    </div>
      <div className="field">
      <input
        name="city"
        value={form.city}
        onChange={updateField}
        required
        placeholder=" "
      />
      <label>City *</label>
    </div>
  </div>

  {/* ---------- ROW 3 ---------- */}
  <div className="row">
  

    <div className="field">
      <input
        name="location"
        value={form.location}
        onChange={updateField}
        required
        placeholder=" "
      />
      <label>Location *</label>
    </div>
  </div>

  {/* ---------- ROW 4 ---------- */}
  <div className="row">
    <div className="field">
      <input
        name="contact"
        value={form.contact}
        onChange={updateField}
        required
        placeholder=" "
      />
      <label>Contact No. *</label>
    </div>

    <div className="field">
      <input
        name="email"
        value={form.email}
        onChange={updateField}
        required
        placeholder=" "
      />
      <label>Email *</label>
    </div>
  </div>
<div className="row full-row">
  <div className="field textarea-field wide-textarea">
    <textarea
      name="message"
      value={form.message}
      onChange={updateField}
      placeholder=" "
      rows="8"
    />
    <label>Message (Optional)</label>
  </div>
</div>


  <button className="submit-btn" disabled={loading}>
    {loading ? "Please wait..." : "Send Enquiry"}
  </button>

  {message && <p className="message">{message}</p>}
</form>


    </div>
  );
}
