export const icon = (name, size = 20) => {
  const icons = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
    shield: '<path d="M12 3 5 6v5c0 4.6 2.9 8.5 7 10 4.1-1.5 7-5.4 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.1-1.1"/>',
    upload: '<path d="M12 16V4m0 0L7 9m5-5 5 5"/><path d="M5 20h14"/>',
    chat: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    menu: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    send: '<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>',
    paperclip: '<path d="m21.4 11.6-8.8 8.8a6 6 0 0 1-8.5-8.5l9.5-9.5a4 4 0 0 1 5.7 5.7l-9.5 9.5a2 2 0 0 1-2.8-2.8l8.8-8.8"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"/>',
    arrow: '<path d="m9 18 6-6-6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    external: '<path d="M14 3h7v7M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
};

document.body.innerHTML = `
  <style>
    :root {
      --navy: #12245b;
      --blue: #2f5bea;
      --bg: #f5f7fb;
      --line: #e7ebf2;
      --text: #18233a;
      --muted: #7e8899;
      --green: #1aa97c;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: var(--text);
      background: #edf1f7;
    }
    button, input { font: inherit; }
    button { cursor: pointer; }
    #app { min-height: 100vh; display: grid; place-items: center; padding: 22px; }
    .shell {
      width: min(1380px, calc(100vw - 44px));
      height: min(860px, calc(100vh - 44px));
      min-height: 650px;
      display: grid;
      grid-template-columns: 250px minmax(480px, 1fr) 330px;
      background: white;
      border: 1px solid #dde3ec;
      border-radius: 18px;
      overflow: hidden;
      box-shadow: 0 18px 50px rgba(35, 48, 77, .10);
    }
    .sidebar {
      border-right: 1px solid var(--line);
      display: flex;
      flex-direction: column;
      padding: 24px 16px 18px;
      background: #fbfcfe;
    }
    .brand { display: flex; align-items: center; gap: 10px; padding: 0 8px 22px; font-size: 17px; font-weight: 750; color: var(--navy); }
    .brand-mark { width: 34px; height: 34px; display: grid; place-items: center; color: white; border-radius: 9px; background: var(--blue); }
    .brand-mark svg { width: 20px; }
    .new-chat { height: 44px; border: 0; border-radius: 9px; background: var(--blue); color: white; display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 700; margin: 0 4px 19px; box-shadow: 0 7px 16px rgba(47,91,234,.16); }
    .search-box { height: 40px; border: 1px solid var(--line); background: white; border-radius: 8px; display: flex; align-items: center; gap: 8px; padding: 0 11px; color: #9aa3b2; margin: 0 4px 16px; }
    .search-box input { border: 0; outline: 0; width: 100%; color: var(--text); background: transparent; }
    .nav-label { color: #a0a7b4; font-size: 11px; font-weight: 750; letter-spacing: .07em; padding: 4px 10px 8px; }
    .chat-list { display: flex; flex-direction: column; gap: 3px; }
    .chat-item { border: 0; background: transparent; width: 100%; min-height: 50px; border-radius: 8px; text-align: left; padding: 8px 10px; color: #5d6677; display: grid; grid-template-columns: 24px 1fr; align-items: center; gap: 5px; }
    .chat-item.active { background: #edf2ff; color: #274da9; }
    .chat-item strong { display: block; color: inherit; font-size: 13px; margin-bottom: 3px; }
    .chat-item span { display: block; font-size: 11px; color: #98a0ae; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .sidebar-bottom { margin-top: auto; border-top: 1px solid var(--line); padding: 16px 5px 0; }
    .profile { display: flex; align-items: center; gap: 9px; }
    .avatar { width: 35px; height: 35px; border-radius: 50%; background: linear-gradient(135deg,#cbd7ff,#718ad7); display:grid; place-items:center; color:white; font-size:12px; font-weight:800; }
    .profile strong { display:block; font-size:12px; }
    .profile small { color:#9aa3b1; font-size:11px; }
    .main { min-width: 0; display: grid; grid-template-rows: 72px 1fr 118px; background: #fff; }
    .topbar { border-bottom: 1px solid var(--line); display: flex; align-items: center; padding: 0 28px; }
    .topbar h1 { margin: 0; font-size: 18px; }
    .topbar p { margin: 4px 0 0; color: #9aa3b1; font-size: 11px; }
    .topbar-status { margin-left:auto; display:flex; align-items:center; gap:7px; color:#667085; font-size:12px; }
    .status-dot { width:7px; height:7px; border-radius:50%; background:#28b17d; box-shadow:0 0 0 3px #ddf5ec; }
    .conversation { overflow-y:auto; padding: 28px 32px 10px; }
    .message-row { display:flex; gap:11px; margin-bottom:20px; }
    .message-row.user { justify-content:flex-end; }
    .bot-avatar { width:31px; height:31px; flex:0 0 31px; border-radius:8px; background:#edf2ff; color:var(--blue); display:grid; place-items:center; }
    .message { max-width: 78%; }
    .message-row.user .message { max-width:72%; }
    .message-meta { font-size:11px; color:#a1a8b4; margin: 1px 0 7px; }
    .message-row.user .message-meta { text-align:right; }
    .bubble { font-size:13px; line-height:1.65; color:#485267; background:#f5f7fb; border-radius:4px 12px 12px 12px; padding:13px 15px; }
    .message-row.user .bubble { background:#2f5bea; color:white; border-radius:12px 4px 12px 12px; }
    .result-card { margin-top:10px; width: min(440px, 100%); border:1px solid var(--line); border-radius:11px; padding:15px; background:white; box-shadow:0 5px 18px rgba(45,55,78,.05); }
    .result-head { display:flex; align-items:center; gap:9px; }
    .result-logo { width:38px; height:38px; border-radius:9px; background:#f1f3f7; display:grid; place-items:center; font-weight:850; color:#b5bac4; }
    .result-head strong { display:block; font-size:13px; }
    .result-head small { color:#969fac; font-size:11px; }
    .verified { margin-left:auto; color:#198c68; background:#eaf8f2; border-radius:20px; padding:5px 8px; font-size:10px; font-weight:800; display:flex; align-items:center; gap:4px; }
    .result-grid { display:grid; grid-template-columns:1fr 1fr; gap:9px; margin-top:12px; }
    .result-grid div { background:#f8f9fb; border-radius:7px; padding:8px 9px; }
    .result-grid small { display:block; color:#9aa3b1; font-size:9px; margin-bottom:3px; }
    .result-grid strong { display:block; font-size:11px; }
    .composer-wrap { border-top:1px solid var(--line); padding:14px 32px 18px; }
    .suggestions { display:flex; gap:7px; margin-bottom:9px; overflow:hidden; }
    .suggestion { border:1px solid var(--line); background:white; border-radius:18px; height:32px; padding:0 11px; color:#657087; font-size:11px; white-space:nowrap; }
    .suggestion:hover { border-color:#bfcaf2; color:var(--blue); }
    .composer { height:52px; border:1px solid #dfe5ef; border-radius:10px; display:flex; align-items:center; padding:0 8px 0 13px; }
    .composer input { border:0; outline:0; flex:1; min-width:0; color:var(--text); }
    .composer input::placeholder { color:#aab1bd; }
    .tool-btn { border:0; background:transparent; color:#9aa3b1; width:34px; height:34px; display:grid; place-items:center; }
    .send-btn { border:0; background:var(--blue); color:white; width:36px; height:36px; border-radius:8px; display:grid; place-items:center; }
    .right-panel { border-left:1px solid var(--line); background:#fbfcfe; padding:24px 22px; overflow-y:auto; }
    .panel-head { display:flex; align-items:center; justify-content:space-between; margin-bottom:18px; }
    .panel-head h2 { margin:0; font-size:14px; }
    .icon-btn { border:0; background:transparent; color:#9aa3b1; }
    .verify-card { border:1px solid var(--line); border-radius:11px; background:white; overflow:hidden; margin-bottom:12px; }
    .verify-card-head { height:48px; display:flex; align-items:center; padding:0 13px; border-bottom:1px solid var(--line); }
    .verify-card-head h3 { margin:0 0 0 8px; font-size:12px; }
    .mini-status { margin-left:auto; width:20px; height:20px; border-radius:50%; background:#e6f7ef; color:#1aa97c; display:grid; place-items:center; }
    .verify-body { padding:13px; }
    .company-row { display:flex; align-items:center; gap:9px; }
    .company-logo { width:36px; height:36px; border-radius:8px; background:#222c45; color:white; display:grid; place-items:center; font-weight:850; }
    .company-row strong { display:block; font-size:12px; }
    .company-row small { color:#9aa3b1; font-size:10px; }
    .divider { height:1px; background:var(--line); margin:12px 0; }
    .check-row { display:flex; align-items:center; gap:8px; margin:9px 0; font-size:11px; color:#697287; }
    .check-row .check { width:17px; height:17px; border-radius:50%; background:#e7f7ef; color:#1a9b70; display:grid; place-items:center; }
    .check-row a { margin-left:auto; color:#7584a7; }
    .risk-meter { margin:12px 0 5px; }
    .meter-label { display:flex; justify-content:space-between; font-size:10px; color:#9aa3b1; margin-bottom:7px; }
    .meter-track { height:7px; border-radius:10px; background:#edf0f4; overflow:hidden; }
    .meter-fill { width:14%; height:100%; border-radius:10px; background:#28b17d; }
    .source-box { border:1px solid var(--line); border-radius:9px; background:white; padding:12px 13px; }
    .source-box h3 { margin:0 0 10px; font-size:12px; }
    .source { display:flex; align-items:center; gap:8px; color:#697287; font-size:10px; margin:8px 0; }
    .source svg { color:#9aa3b1; }
    .source strong { color:#4d5668; }
    .source-time { margin-left:auto; color:#a5abb6; }
    @media (max-width: 1050px) {
      .shell { grid-template-columns: 210px minmax(480px,1fr); }
      .right-panel { display:none; }
    }
    @media (max-width: 760px) {
      #app { padding:0; }
      .shell { width:100vw; height:100vh; min-height:600px; border-radius:0; border:0; grid-template-columns:1fr; }
      .sidebar { display:none; }
      .conversation { padding-left:16px; padding-right:16px; }
      .composer-wrap { padding-left:16px; padding-right:16px; }
    }
  </style>
  <div class="shell">
    <aside class="sidebar">
      <div class="brand"><div class="brand-mark">${icon('shield')}</div> JobVerify AI</div>
      <button class="new-chat" id="newChat">${icon('plus', 18)} New chat</button>
      <div class="search-box">${icon('search', 16)}<input placeholder="Search chats" /></div>
      <div class="nav-label">RECENT CHATS</div>
      <div class="chat-list">
        <button class="chat-item active">${icon('chat', 16)}<div><strong>Google job offer</strong><span>Today, 11:24 AM</span></div></button>
        <button class="chat-item">${icon('chat', 16)}<div><strong>LinkedIn recruiter</strong><span>Yesterday</span></div></button>
        <button class="chat-item">${icon('chat', 16)}<div><strong>Remote support role</strong><span>Nov 24</span></div></button>
        <button class="chat-item">${icon('chat', 16)}<div><strong>Data analyst position</strong><span>Nov 21</span></div></button>
      </div>
      <div class="sidebar-bottom">
        <div class="profile"><div class="avatar">AP</div><div><strong>Alex Parker</strong><small>alex@company.com</small></div></div>
      </div>
    </aside>
    <main class="main">
      <header class="topbar">
        <div><h1>Google job offer</h1><p>Job verification assistant</p></div>
        <div class="topbar-status"><span class="status-dot"></span> Verified mode</div>
      </header>
      <section class="conversation" id="conversation">
        <div class="message-row user">
          <div class="message"><div class="message-meta">You · 11:24 AM</div><div class="bubble">Can you verify this job offer from Google?</div></div>
        </div>
        <div class="message-row">
          <div class="bot-avatar">${icon('shield', 17)}</div>
          <div class="message">
            <div class="message-meta">JobVerify AI · 11:24 AM</div>
            <div class="bubble">I’ve started a verification scan. Share the offer link, email, or upload a screenshot and I’ll cross-check the company, recruiter, domain, and application details.</div>
            <div class="result-card">
              <div class="result-head">
                <div class="result-logo">G</div>
                <div><strong>Senior Product Designer</strong><small>Google LLC · Mountain View, CA</small></div>
                <div class="verified">${icon('check', 12)} Verified</div>
              </div>
              <div class="result-grid">
                <div><small>COMPANY</small><strong>Google LLC</strong></div>
                <div><small>DOMAIN</small><strong>google.com</strong></div>
                <div><small>SOURCE</small><strong>Official careers</strong></div>
                <div><small>RISK LEVEL</small><strong style="color:#1a9b70">Low · 14%</strong></div>
              </div>
            </div>
          </div>
        </div>
        <div class="message-row">
          <div class="bot-avatar">${icon('shield', 17)}</div>
          <div class="message">
            <div class="message-meta">JobVerify AI · 11:25 AM</div>
            <div class="bubble">I found the role on Google’s official careers page and confirmed that the recruiter email uses the <strong>google.com</strong> domain. This offer appears legitimate, but make sure you never pay fees or share financial details during hiring.</div>
          </div>
        </div>
      </section>
      <footer class="composer-wrap">
        <div class="suggestions">
          <button class="suggestion" data-message="Check the recruiter’s email">Check recruiter email</button>
          <button class="suggestion" data-message="Can you verify the salary details?">Verify salary</button>
          <button class="suggestion" data-message="What red flags should I look for?">Check red flags</button>
        </div>
        <form class="composer" id="composer">
          <input id="messageInput" placeholder="Paste a job link, email, or describe the offer..." autocomplete="off" />
          <button type="button" class="tool-btn" title="Attach file">${icon('paperclip', 18)}</button>
          <button type="button" class="tool-btn" title="Voice input">${icon('mic', 18)}</button>
          <button type="submit" class="send-btn" title="Send">${icon('send', 17)}</button>
        </form>
      </footer>
    </main>
    <aside class="right-panel">
      <div class="panel-head"><h2>Verification report</h2><button class="icon-btn">${icon('menu', 18)}</button></div>
      <div class="verify-card">
        <div class="verify-card-head">${icon('briefcase', 17)}<h3>Job details</h3><div class="mini-status">${icon('check', 13)}</div></div>
        <div class="verify-body">
          <div class="company-row"><div class="company-logo">G</div><div><strong>Google LLC</strong><small>Technology · 1,000+ employees</small></div></div>
          <div class="divider"></div>
          <div class="check-row"><span class="check">${icon('check', 10)}</span><span>Official company website</span><a>${icon('external', 12)}</a></div>
          <div class="check-row"><span class="check">${icon('check', 10)}</span><span>Recruiter domain</span><a>${icon('external', 12)}</a></div>
          <div class="check-row"><span class="check">${icon('check', 10)}</span><span>Role on careers page</span><a>${icon('external', 12)}</a></div>
          <div class="risk-meter"><div class="meter-label"><span>Fraud risk</span><strong style="color:#1a9b70">Low</strong></div><div class="meter-track"><div class="meter-fill"></div></div></div>
        </div>
      </div>
      <div class="source-box">
        <h3>Verification sources</h3>
        <div class="source">${icon('globe', 15)}<strong>careers.google.com</strong><span class="source-time">Live</span></div>
        <div class="source">${icon('shield', 15)}<strong>Domain registry</strong><span class="source-time">Verified</span></div>
        <div class="source">${icon('briefcase', 15)}<strong>Company records</strong><span class="source-time">Verified</span></div>
      </div>
    </aside>
  </div>
`;
const conversation = document.getElementById('conversation');
const input = document.getElementById('messageInput');
const composer = document.getElementById('composer');

function appendMessage(text) {
  const row = document.createElement('div');
  row.className = 'message-row user';
  row.innerHTML = `<div class="message"><div class="message-meta">You · just now</div><div class="bubble"></div></div>`;
  row.querySelector('.bubble').textContent = text;
  conversation.appendChild(row);
  conversation.scrollTop = conversation.scrollHeight;
  setTimeout(() => appendBotReply(text), 450);
}

function appendBotReply(text) {
  let answer = 'I’ll include that detail in the verification. A legitimate employer should use an official company email domain and never ask you to pay for application, training, or equipment.';
  if (/salary|pay/i.test(text)) answer = 'The salary range should match similar roles listed on the company’s official careers page. I would treat unusually high pay combined with an immediate hiring decision as a warning sign.';
  if (/recruiter|email/i.test(text)) answer = 'The recruiter address should match the company’s official domain. Be cautious of free email providers, slight misspellings, or domains that were registered very recently.';
  if (/red flag/i.test(text)) answer = 'Key red flags include requests for payment, gift cards or bank access, pressure to act immediately, an unofficial email domain, and offers made before a proper interview.';
  const row = document.createElement('div');
  row.className = 'message-row';
  row.innerHTML = `<div class="bot-avatar">${icon('shield',17)}</div><div class="message"><div class="message-meta">JobVerify AI · just now</div><div class="bubble"></div></div>`;
  row.querySelector('.bubble').textContent = answer;
  conversation.appendChild(row);
  conversation.scrollTop = conversation.scrollHeight;
}

composer.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  appendMessage(text);
  input.value = '';
});

document.querySelectorAll('.suggestion').forEach((button) => {
  button.addEventListener('click', () => appendMessage(button.dataset.message));
});

document.getElementById('newChat').addEventListener('click', () => {
  conversation.innerHTML = '';
  appendBotReply('start');
});