
"use client";

import { useState } from "react";
import { Send } from "lucide-react";

import "./support.scss";

export default function SupportPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("Support Request:", form);

    // Connect your support API here.
  };

  return (
    <main className="supportPage">
      <section className="supportCard">
        <div className="supportHeader">
          <span className="supportBadge">Support</span>

          <h1>
            We're Here to <span>Help</span>
          </h1>

          <p>
            Have a question, facing an issue or need assistance?
            Send us a message and our team will get back to you soon.
          </p>
        </div>

        <form className="supportForm" onSubmit={handleSubmit}>
          <div className="formGrid">
            <div className="formGroup">
              <label htmlFor="name">
                Your Name <span>*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="formGroup">
              <label htmlFor="email">
                Your Email <span>*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="formGroup">
            <label htmlFor="subject">
              Subject <span>*</span>
            </label>

            <select
              id="subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Select a subject
              </option>
              <option value="account">Account & Login</option>
              <option value="quiz">Quiz Related Issue</option>
              <option value="leaderboard">Leaderboard & Points</option>
              <option value="technical">Technical Problem</option>
              <option value="feedback">Feedback & Suggestions</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="formGroup">
            <label htmlFor="message">
              Your Message <span>*</span>
            </label>

            <textarea
              id="message"
              name="message"
              placeholder="Write your message..."
              value={form.message}
              onChange={handleChange}
              rows={5}
              required
            />
          </div>

          <button type="submit" className="submitButton">
            <Send size={20} />
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}
