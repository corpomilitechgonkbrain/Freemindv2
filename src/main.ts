
import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("FreeMind could not find its app container.");
}

app.innerHTML = `
  <main class="layout">
    <header class="topbar">
      <div class="brand">
        <div class="logo">F</div>
        <div>
          <h1>FreeMind</h1>
          <p>Think freely. Build boldly.</p>
        </div>
      </div>
      <span class="status">
        <span class="status-dot"></span>
        Ready
      </span>
    </header>

    <section class="chat" aria-label="Chat with FreeMind">
      <div class="welcome" id="welcome">
        <div class="welcome-icon">✳</div>
        <h2>Your ideas have no limits.</h2>
        <p>
          Welcome to FreeMind. Start a conversation,
          explore an idea, or work on something new.
        </p>
        <div class="suggestions">
          <button class="suggestion">Help me write code</button>
          <button class="suggestion">Explain a difficult topic</button>
          <button class="suggestion">Brainstorm a new idea</button>
        </div>
      </div>

      <div class="messages" id="messages"
        aria-live="polite"></div>
    </section>

    <form class="composer" id="chat-form">
      <label class="sr-only" for="prompt">Your message</label>
      <textarea
        id="prompt"
        placeholder="Message FreeMind..."
        rows="1"
        maxlength="4000"
        required
      ></textarea>
      <button class="send" type="submit"
        aria-label="Send message">↑</button>
      <p class="disclaimer">
        FreeMind preview · AI connection not configured yet
      </p>
    </form>
  </main>
`;

const form = document.querySelector<HTMLFormElement>("#chat-form")!;
const prompt = document.querySelector<HTMLTextAreaElement>("#prompt")!;
const messages = document.querySelector<HTMLDivElement>("#messages")!;
const welcome = document.querySelector<HTMLDivElement>("#welcome")!;

function addMessage(role: "user" | "assistant", text: string) {
  const message = document.createElement("article");
  message.className = `message ${role}`;

  const label = document.createElement("strong");
  label.textContent = role === "user" ? "You" : "FreeMind";

  const content = document.createElement("p");
  content.textContent = text;

  message.append(label, content);
  messages.appendChild(message);
  message.scrollIntoView({ behavior: "smooth", block: "end" });
}

function sendMessage(text: string) {
  const cleanText = text.trim();
  if (!cleanText) return;

  welcome.hidden = true;
  addMessage("user", cleanText);

  addMessage(
    "assistant",
    "Your message was received by the interface. Connect an AI backend to enable real AI responses."
  );
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(prompt.value);
  prompt.value = "";
  prompt.focus();
});

document.querySelectorAll<HTMLButtonElement>(".suggestion")
  .forEach((button) => {
    button.addEventListener("click", () => {
      prompt.value = button.textContent ?? "";
      prompt.focus();
    });
  });

prompt.addEventListener("keydown", (event) => {
  if (
    event.key === "Enter" &&
    !event.shiftKey &&
    !event.isComposing
  ) {
    event.preventDefault();
    form.requestSubmit();
  }
});
