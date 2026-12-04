const warningPatterns = [
  {
    pattern: /\b(upfront|up-front|application|training|equipment|processing|background check)\s+(fee|payment|cost|charge)s?\b|\b(pay|send|wire)\s+(us|them|the company|a fee|money)\b/i,
    warning: 'A request to pay an upfront fee for an application, training, or equipment is a serious warning sign. Pause and verify the opportunity directly through the employer’s official website.',
  },
  {
    pattern: /\b(gift card|crypto(currency)?|bitcoin|wire transfer|money mule)\b/i,
    warning: 'Requests involving gift cards, cryptocurrency, wire transfers, or moving money are strong scam indicators. Do not send money or forward funds.',
  },
  {
    pattern: /\b(bank account|bank details|credit card|social security|social insurance|passport number|government id|tax id|password)\b/i,
    warning: 'Be cautious about sharing financial details, passwords, or government ID information before you have independently confirmed the employer and the hiring process.',
  },
  {
    pattern: /\b(urgent|immediately|right now|today only|act fast|limited time|keep.{0,12}secret)\b/i,
    warning: 'Pressure to act immediately or keep the process secret is a warning sign. Take time to verify the role using contact information from the company’s official website.',
  },
];

const standardReply = 'I can help you think through warning signs, but this demo cannot verify a company, recruiter, email address, or job listing. Check the role on the employer’s official careers site, and contact the company using details you find independently. Never pay to get hired.';

function getReply(message) {
  const warning = warningPatterns.find(({ pattern }) => pattern.test(message));
  if (warning) {
    return `${warning.warning} I can only flag patterns in the text you share; this is not a live verification.`;
  }

  if (/\b(email|recruiter|sender|domain|address)\b/i.test(message)) {
    return 'Look at the exact part after “@” and compare it character by character with the domain linked from the company’s official website. A matching-looking address alone is not proof. Contact the employer through its published website or phone number, not through details in a suspicious message.';
  }

  if (/\b(red flag|warning sign|scam|fraud|suspicious)\b/i.test(message)) {
    return 'Common warning signs include upfront fees, gift cards or crypto, requests to move money, pressure to act quickly, interviews conducted only over text, and email domains that imitate a real company. Any one clue needs context; verify through an independent company channel.';
  }

  if (/\b(salary|pay|wage|compensation)\b/i.test(message)) {
    return 'Compare the pay with the range on the employer’s official careers page and reputable salary sources. Unusually high pay paired with little screening, urgent pressure, or requests for money deserves extra caution.';
  }

  if (/\b(verify|legitimate|real|genuine|authentic|check this|is this)\b/i.test(message)) {
    return 'I can’t confirm whether a specific offer is genuine from a message alone. Find the job on the employer’s official careers website, verify the recruiter through independently published contact details, and do not pay fees or share sensitive information while uncertain.';
  }

  return standardReply;
}

function appendMessage(conversation, text, sender) {
  const row = document.createElement('article');
  row.className = `message-row ${sender}`;

  const label = document.createElement('p');
  label.className = 'message-label';
  label.textContent = sender === 'user' ? 'You' : 'JobVerify AI · Demo';

  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  bubble.textContent = text;

  row.append(label, bubble);
  conversation.append(row);
  conversation.scrollTop = conversation.scrollHeight;
}

export function initializeChatBot({ conversation, composer, input, newChatButton, suggestionButtons }) {
  function sendMessage(message) {
    const text = message.trim();
    if (!text) return;

    appendMessage(conversation, text, 'user');
    appendMessage(conversation, getReply(text), 'assistant');
  }

  composer.addEventListener('submit', (event) => {
    event.preventDefault();
    sendMessage(input.value);
    input.value = '';
    input.focus();
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      composer.requestSubmit();
    }
  });

  suggestionButtons.forEach((button) => {
    button.addEventListener('click', () => sendMessage(button.dataset.message || ''));
  });

  newChatButton.addEventListener('click', () => {
    conversation.replaceChildren();
    input.value = '';
    input.focus();
  });
}
