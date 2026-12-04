import { initializeChatBot } from './chatbot.js';

const app = document.querySelector('#app');

app.innerHTML = `
  <main class="workspace">
    <aside class="sidebar" aria-label="App navigation">
      <a class="brand" href="#" aria-label="JobVerify AI home">
        <span class="brand-mark" aria-hidden="true">✓</span>
        <span>JobVerify <span class="brand-ai">AI</span></span>
      </a>

      <button class="new-chat" id="newChat" type="button">
        <span aria-hidden="true">＋</span> New check
      </button>

      <p class="sidebar-label">YOUR ASSISTANT</p>
      <div class="nav-item active"><span aria-hidden="true">✦</span> Job offer chat</div>

      <div class="sidebar-note">
        <span class="note-icon" aria-hidden="true">i</span>
        <p>This demo offers general safety guidance. It does not confirm that a job, company, or recruiter is genuine.</p>
      </div>

      <div class="sidebar-footer">
        <span class="profile-avatar" aria-hidden="true">JV</span>
        <span><strong>Job seeker</strong><small>Private session</small></span>
      </div>
    </aside>

    <section class="chat-panel" aria-label="Job offer assistant">
      <header class="topbar">
        <div>
          <p class="eyebrow">JOB SEARCH SAFETY</p>
          <h1>Job offer chat</h1>
        </div>
        <span class="demo-badge"><span aria-hidden="true">●</span> Demo mode</span>
      </header>

      <div class="conversation" id="conversation" aria-live="polite" aria-relevant="additions">
        <div class="welcome">
          <div class="welcome-icon" aria-hidden="true">✓</div>
          <p class="eyebrow">YOUR JOB SEARCH SIDEKICK</p>
          <h2>Let's look at that job offer.</h2>
          <p>Share the message, recruiter email domain, or job description. I can point out common warning signs and suggest what to verify independently.</p>
          <div class="welcome-caution"><strong>Important:</strong> Don’t share passwords, bank details, government ID numbers, or other sensitive personal information here.</div>
        </div>
      </div>

      <footer class="composer-wrap">
        <div class="suggestions" aria-label="Suggested questions">
          <button class="suggestion" type="button" data-message="What are common job scam warning signs?">Common warning signs</button>
          <button class="suggestion" type="button" data-message="How can I check whether a recruiter email is genuine?">Check recruiter email</button>
          <button class="suggestion" type="button" data-message="They asked me to pay for equipment. Is that safe?">Payment request</button>
        </div>
        <form class="composer" id="composer">
          <label class="sr-only" for="messageInput">Describe a job offer or ask a question</label>
          <textarea id="messageInput" rows="1" maxlength="4000" placeholder="Describe an offer or ask a question…" autocomplete="off"></textarea>
          <button class="send-btn" id="sendButton" type="submit" aria-label="Send message">
            <span aria-hidden="true">↑</span>
          </button>
        </form>
        <p class="composer-hint">Demo responses are generated locally and are not a substitute for independent checks.</p>
      </footer>
    </section>

    <aside class="report-panel" aria-label="Safety checklist">
      <div class="report-heading">
        <span class="report-icon" aria-hidden="true">⌕</span>
        <div><p class="eyebrow">QUICK REFERENCE</p><h2>Safety checklist</h2></div>
      </div>

      <section class="checklist-card">
        <h3>Before you respond</h3>
        <ul class="checklist">
          <li><span aria-hidden="true">1</span><p>Find the role on the employer’s official careers website.</p></li>
          <li><span aria-hidden="true">2</span><p>Contact the company using details from its official website.</p></li>
          <li><span aria-hidden="true">3</span><p>Check the sender’s domain carefully for misspellings.</p></li>
          <li><span aria-hidden="true">4</span><p>Never pay to apply, get hired, or receive equipment.</p></li>
        </ul>
      </section>

      <section class="warning-card">
        <span class="warning-icon" aria-hidden="true">!</span>
        <h3>Pause if you feel pressured</h3>
        <p>Urgency, secrecy, upfront payments, or requests for financial information are reasons to stop and verify through an independent channel.</p>
      </section>

      <p class="report-disclaimer">No live company, domain, or job-board checks are performed in this demo.</p>
    </aside>
  </main>
`;

initializeChatBot({
  conversation: document.querySelector('#conversation'),
  composer: document.querySelector('#composer'),
  input: document.querySelector('#messageInput'),
  newChatButton: document.querySelector('#newChat'),
  suggestionButtons: document.querySelectorAll('.suggestion'),
});
