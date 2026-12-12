import { StrictMode, useState, type FormEvent } from "react";
import { createRoot } from "react-dom/client";

interface ChatResponse {
  answer: string;
}

function isChatResponse(value: unknown): value is ChatResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "answer" in value &&
    typeof value.answer === "string"
  );
}

export function App() {
  const [message, setMessage] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedMessage = message.trim();
    if (!trimmedMessage || loading) return;

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmedMessage }),
      });

      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }

      const data: unknown = await response.json();
      if (!isChatResponse(data)) {
        throw new Error("The server returned an invalid response");
      }

      setAnswer(data.answer);
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to send your message",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>Agent Hub</h1>
      <form onSubmit={submitMessage}>
        <label htmlFor="chat-message">Message</label>
        <textarea
          id="chat-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
        />
        <button type="submit" disabled={loading || !message.trim()}>
          {loading ? "Sending…" : "Send"}
        </button>
      </form>
      {error && <p role="alert">{error}</p>}
      {loading && <p role="status">Waiting for a response…</p>}
      {answer && <p aria-live="polite">{answer}</p>}
    </main>
  );
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Missing root element");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
