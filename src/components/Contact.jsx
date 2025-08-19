import { useState } from "react";
import { db } from "../lib/firebase";
import { ref, push, serverTimestamp } from "firebase/database";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [error, setError] = useState(null);

  const COOLDOWN_MS = 10 * 60 * 1000; // 10 minutes
  const LS_KEY = "contactLastSentAt";

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Cooldown check
    let last = 0;
    try {
      const raw = localStorage.getItem(LS_KEY);
      last = raw ? parseInt(raw, 10) || 0 : 0;
    } catch {
      // ignore
      last = 0;
    }
    const now = Date.now();
    if (last && now - last < COOLDOWN_MS) {
      const remaining = COOLDOWN_MS - (now - last);
      const mins = Math.ceil(remaining / 60000);
      setError(`Please wait ${mins} minute${mins > 1 ? "s" : ""} before sending another message.`);
      setStatus("error");
      return;
    }

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill out all fields.");
      return;
    }

    try {
      setStatus("sending");
      await push(ref(db, "messages"), {
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        createdAt: serverTimestamp(),
      });
      // Save last sent timestamp
      try {
        localStorage.setItem(LS_KEY, String(now));
      } catch {
        // ignore
      }
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (e) {
      setStatus("error");
      setError(e?.message || "Failed to send message");
    }
  };

  return (
    <section id="contact-section">
      <div className="section-content" style={{ width: "100%", maxWidth: 720 }}>
        <h1>Contact</h1>
        <p>Leave your message</p>

        <form onSubmit={onSubmit} className="login-form" style={{ margin: "1rem auto 0" }}>
          <label>
            Name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Your name"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>
          <label>
            Message
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              required
              placeholder="How can I help you?"
              style={{ resize: "vertical" }}
            />
          </label>

          {error && <div className="form-error">{error}</div>}
          {status === "success" && (
            <div style={{
              color: "#c4f1c4",
              background: "rgba(0, 128, 0, 0.12)",
              border: "1px solid rgba(0, 128, 0, 0.25)",
              padding: "0.5rem 0.75rem",
              borderRadius: 10,
              marginBottom: "0.5rem",
            }}>
              Message sent! Thank you.
            </div>
          )}

          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </section>
  );
}