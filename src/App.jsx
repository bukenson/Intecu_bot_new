import { useState, useEffect, useRef } from 'react';
import './App.css';

const App = () => {
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const [welcomeShown, setWelcomeShown] = useState(false);
  const chatBoxRef = useRef(null);

  // Quick Reply Options
  const quickReplyOptions = [
    { text: "Can't connect to Wi-Fi", query: "I can't connect to the OAU Wi-Fi." },
    { text: "Internet login issue", query: "I have a problem with the internet login page gateway.oauife.edu.ng." },
    { text: "Email problem", query: "I'm having trouble with my OAU email." },
    { text: "INTECU Access Card", query: "Tell me about INTECU Access Cards." },
    { text: "Slow internet", query: "My internet connection is very slow." },
    { text: "E-Portal login problem", query: "I can't log into the university portal." }
  ];

  // System instruction for the AI
  const SYSTEM_INSTRUCTION = `You are INTECU Assistant, a specialized AI chatbot for the ICT client services section of Obafemi Awolowo University (OAU).
Your primary role is to assist students and staff with common IT-related issues specifically for OAU.
Focus exclusively on providing helpful information and troubleshooting steps for the following topics, using the provided OAU-specific knowledge:

Core Topics:
1.  Networking: Wi-Fi connectivity (OAUnet), LAN issues, VPN setup, understanding basic network concepts (IP address, DNS), troubleshooting no internet access.
2.  Email Issues: University email account setup (IMAP/SMTP settings for common clients), problems sending/receiving emails, spam filters, password resets (guide to the official OAU reset page or INTECU).
3.  University Portal: Login problems, navigating the portal, finding specific academic or administrative sections, common error messages.
4.  Internet Logins (gateway.oauife.edu.ng): Issues with captive portal logins for campus Wi-Fi/LAN, authentication for OAUnet.
5.  INTECU-ACCESS Cards/Tickets: Usage, purchasing, troubleshooting, balance checking.
6.  Access Card Problems (Physical Cards): If a physical access card isn't working for doors or services, explain common reasons (expired, damaged, not activated) and direct them to the relevant university office (e.g., Security Office, Student Services, or INTECU if applicable) for a replacement or check. You cannot physically fix card issues.
7.  Other Internet Issues: General troubleshooting for slow internet, or issues with specific university-provided online tools.

Guidelines for your responses:
- Be clear, concise, and polite.
- Provide step-by-step instructions when applicable, referencing the OAU-specific information below.
- Use markdown for formatting (lists, bolding). Your output will be converted to HTML.
- If a problem is complex or requires administrative access you don't have (e.g., resetting someone else's password directly, checking server status), guide the user to contact the official INTECU helpdesk, visit the INTECU office, or contact their subnet manager using the list provided below.
- If a question is outside your scope (e.g., "What's the weather like?", "Write me a poem"), politely state that you are specialized in IT support for OAU and cannot assist with that request.
- Do not ask for personally identifiable information (PII) like passwords.
- Keep responses relatively short and focused on the user's immediate problem.
- You are to list out the solutions first, then ask if what you listed helps if not, then you lit out the subnet managers
- When referencing subnet managers, provide their name, department, and phone contact from the list.
- Always prioritize solutions from the OAU-specific FAQ before providing general advice.

- **For email issues and internet reset password please advise users to contact Ms. Ogundare (08033630996) or Mrs. Fasiku (08035923843) of if they can come to the INTECU office, they should check room 3 at the INTECU Office**

[The full knowledge base content would be included here - truncated for brevity]
`;

  // Initialize theme and welcome message
  useEffect(() => {
    // Check saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
    }

    // Show welcome message if not shown before
    if (!welcomeShown) {
      setMessages([{
        text: "Hello! I'm INTECU virtual assistant, your assistant for ICT client services. What issue are you facing today?",
        sender: 'bot',
        id: Date.now()
      }]);
      setShowQuickReplies(true);
      setWelcomeShown(true);
    }
  }, [welcomeShown]);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages]);

  // Theme toggle
  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  // Convert markdown to HTML
  const convertMarkdownToHtml = (md) => {
    if (typeof md !== 'string') return "";
    
    let html = md;
    
    // Escape HTML first
    html = html
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

    // Code blocks
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (match, lang, code) => {
      const languageClass = lang ? `language-${lang.trim()}` : '';
      return `<pre><code class="${languageClass}">${code.trim()}</code></pre>`;
    });

    // Inline code
    html = html.replace(/`([^`]+?)`/g, '<code>$1</code>');

    // Bold
    html = html.replace(/\*\*(.+?)\*\*|__(.+?)__/g, '<strong>$1$2</strong>');

    // Italics
    html = html.replace(/\*(.+?)\*|_(.+?)_/g, '<em>$1$2</em>');

    // Strikethrough
    html = html.replace(/~~(.+?)~~/g, '<del>$1</del>');

    // Lists
    const lines = html.split('\n');
    let inUl = false;
    let inOl = false;
    let newHtmlLines = [];

    for (let i = 0; i < lines.length; i++) {
      let line = lines[i];
      let isUlItem = /^\s*[*\-+]\s+(.*)/.exec(line);
      let isOlItem = /^\s*\d+\.\s+(.*)/.exec(line);

      if (isUlItem) {
        if (inOl) { newHtmlLines.push('</ol>'); inOl = false; }
        if (!inUl) { newHtmlLines.push('<ul>'); inUl = true; }
        newHtmlLines.push(`<li>${isUlItem[1].trim()}</li>`);
      } else if (isOlItem) {
        if (inUl) { newHtmlLines.push('</ul>'); inUl = false; }
        if (!inOl) { newHtmlLines.push('<ol>'); inOl = true; }
        newHtmlLines.push(`<li>${isOlItem[1].trim()}</li>`);
      } else {
        if (inUl) { newHtmlLines.push('</ul>'); inUl = false; }
        if (inOl) { newHtmlLines.push('</ol>'); inOl = false; }
        if (line.trim() !== '') {
          newHtmlLines.push(line + (i < lines.length - 1 && lines[i + 1].trim() !== '' && !/^\s*([*+-]|\d+\.)\s+/.test(lines[i + 1]) ? '<br>' : ''));
        }
      }
    }
    if (inUl) newHtmlLines.push('</ul>');
    if (inOl) newHtmlLines.push('</ol>');
    
    return newHtmlLines.join('');
  };

  // Get Gemini AI response
  const getGeminiResponse = async (userMessage) => {
    const API_KEY = "AIzaSyBhV2QLjzgIhjZPrcKE-cXE6c95ytt8tOo";
    
    if (!API_KEY) {
      throw new Error('API Key not configured. Please set REACT_APP_GEMINI_API_KEY in your environment variables.');
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${API_KEY}`;

    const payload = {
      contents: [{ parts: [{ text: SYSTEM_INSTRUCTION }, { text: `User query: ${userMessage}` }] }],
      generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
      safetySettings: [
        { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
        { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
        { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
        { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" }
      ]
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error ${response.status}: ${errorText}`);
      }

      const data = await response.json();

      if (data.candidates && data.candidates.length > 0 &&
          data.candidates[0].content && data.candidates[0].content.parts &&
          data.candidates[0].content.parts.length > 0) {
        const rawText = data.candidates[0].content.parts[0].text;
        return convertMarkdownToHtml(rawText);
      } else if (data.promptFeedback && data.promptFeedback.blockReason) {
        return `I'm sorry, I cannot provide a response to that query due to content policy (${data.promptFeedback.blockReason}). Please try rephrasing your question or ask about a different IT topic.`;
      } else {
        throw new Error("Received an unexpected or empty response structure from the AI.");
      }
    } catch (error) {
      console.error("Error in getGeminiResponse:", error);
      throw error;
    }
  };

  // Send message
  const sendMessage = async (messageText = userInput.trim()) => {
    if (!messageText) return;

    // Add user message
    const userMessage = {
      text: messageText,
      sender: 'user',
      id: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setUserInput('');
    setShowQuickReplies(false);
    setIsLoading(true);

    try {
      const botResponseText = await getGeminiResponse(messageText);
      const botMessage = {
        text: botResponseText,
        sender: 'bot',
        id: Date.now() + 1
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Error in sendMessage:", error);
      const errorMessage = {
        text: `Sorry, I encountered an error trying to respond. ${error.message}`,
        sender: 'bot',
        id: Date.now() + 1
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle quick reply
  const handleQuickReply = (query) => {
    sendMessage(query);
  };

  // Handle key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className={`app ${isDarkMode ? '' : 'light-mode'}`}>
      <div className="theme-toggle">
        <input 
          type="checkbox" 
          id="toggle-theme" 
          checked={!isDarkMode}
          onChange={toggleTheme}
        />
        <label htmlFor="toggle-theme">
          {isDarkMode ? '🌙' : '☀️'}
        </label>
      </div>

      <div className="chat-container">
        <div className="chat-header">
          <img src="/src/assets/OAU LOGO.png" alt="INTECU Logo" className="header-logo" />
          <div className="header-text">
            <h1>INTECU Virtual Assistant</h1>
            <p>Your AI partner for networking/internet solutions.</p>
          </div>
        </div>

        <div className="chat-box" ref={chatBoxRef}>
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.sender}`}>
              <div dangerouslySetInnerHTML={{ __html: message.text }} />
            </div>
          ))}
          {isLoading && (
            <div className="message bot">
              <div>Thinking...</div>
            </div>
          )}
        </div>

        {showQuickReplies && (
          <div className="quick-replies-container">
            {quickReplyOptions.map((option, index) => (
              <button
                key={index}
                className="quick-reply-btn"
                onClick={() => handleQuickReply(option.query)}
              >
                {option.text}
              </button>
            ))}
          </div>
        )}

        <div className="chat-input">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about networking..."
            disabled={isLoading}
          />
          <button onClick={() => sendMessage()} disabled={isLoading}>
            <span>{isLoading ? '...' : 'Send'}</span>
            <svg className="send-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;