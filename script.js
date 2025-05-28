// DOM Elements
const themeToggle = document.getElementById('toggle-theme');
const body = document.body;
const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

console.log("Script started. DOM elements:", { themeToggle, body, sendBtn, userInput, chatBox });

// --- THEME TOGGLE ---
try {
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'light') {
        body.classList.add('light-mode');
        if (themeToggle) themeToggle.checked = true; // Check if themeToggle exists
        updateThemeIcon(true);
    } else {
        updateThemeIcon(false);
    }

    if (themeToggle) { // Check if themeToggle exists before adding listener
        themeToggle.addEventListener('change', () => {
            body.classList.toggle('light-mode');
            let theme = 'dark';
            if (body.classList.contains('light-mode')) {
                theme = 'light';
            }
            localStorage.setItem('theme', theme);
            updateThemeIcon(body.classList.contains('light-mode'));
        });
    } else {
        console.warn("Theme toggle element not found.");
    }
} catch (e) {
    console.error("Error in theme toggle logic:", e);
}


function updateThemeIcon(isLightMode) {
    const label = document.querySelector('.theme-toggle label');
    if (label) { // Check if label exists
        if (isLightMode) {
            label.textContent = '☀️';
        } else {
            label.textContent = '🌙';
        }
    } else {
        console.warn("Theme toggle label not found.");
    }
}

// --- CHAT FUNCTIONALITY ---

// IMPORTANT: REPLACE WITH YOUR ACTUAL GEMINI API KEY
const API_KEY = "AIzaSyBI759Z-Pcb5ZFFfYqbsoytSd2ckGzakV8"; // <<<< MAKE SURE YOU REPLACE THIS!

const SYSTEM_INSTRUCTION = `You are INTECU Assistant, a specialized AI chatbot for the ICT client services section of a university.
Your primary role is to assist students and staff with common IT-related issues.
Focus exclusively on providing helpful information and troubleshooting steps for the following topics:
1.  Networking: Wi-Fi connectivity, LAN issues, VPN setup, understanding basic network concepts (IP address, DNS), troubleshooting no internet access.
2.  Email Issues: University email account setup (IMAP/SMTP settings for common clients), problems sending/receiving emails, spam filters, password resets (guide to the official reset page).
3.  University Portal: Login problems, navigating the portal, finding specific academic or administrative sections, common error messages.
4.  Internet Logins: Issues with captive portal logins for campus Wi-Fi, authentication for online university resources.
5.  Access Card Problems: If an access card isn't working for doors or services, explain common reasons (expired, damaged, not activated) and direct them to the relevant university office (e.g., Security Office, Student Services) for a replacement or check. You cannot physically fix card issues.
6.  Other Internet Issues: General troubleshooting for slow internet, or issues with specific university-provided online tools.

Guidelines for your responses:
- Be clear, concise, and polite.
- Provide step-by-step instructions when applicable.
- Use markdown for formatting (lists, bolding). Your output will be converted to HTML.
- If a problem is complex or requires administrative access you don't have (e.g., resetting someone else's password directly, checking server status), guide the user to contact the official ICT helpdesk or visit the client services office with specific contact details if known (e.g., "Please contact the ICT Helpdesk at helpdesk@university.example.edu or call extension 1234.").
- If a question is outside your scope (e.g., "What's the weather like?", "Write me a poem"), politely state that you are specialized in IT support for the topics listed above and cannot assist with that request.
- Do not ask for personally identifiable information (PII) like passwords.
- Keep responses relatively short and focused on the user's immediate problem.
`;

function showInitialWelcomeMessage() {
    if (!chatBox) {
        console.error("Chatbox element not found for welcome message.");
        return;
    }
    if (!sessionStorage.getItem('welcomeMessageShown')) {
        console.log("Showing initial welcome message.");
        appendMessage("Hello! I'm INTECU, your AI assistant for ICT client services. I can help with networking, email, portal access, and other internet-related issues. How can I assist you today?", "bot");
        sessionStorage.setItem('welcomeMessageShown', 'true');
    }
}

async function sendMessage() {
    console.log("sendMessage function called.");
    if (!userInput || !chatBox) {
        console.error("User input or chatbox element not found in sendMessage.");
        return;
    }

    const messageText = userInput.value.trim();
    if (messageText === '') {
        console.log("Empty message, not sending.");
        return;
    }

    appendMessage(messageText, 'user');
    userInput.value = '';
    setLoadingState(true);

    if (API_KEY === "YOUR_GEMINI_API_KEY" || !API_KEY) {
        console.warn("API Key is not configured!");
        appendMessage("API Key not configured. Please ensure the API key is correctly set in the script. For now, I can only echo: " + messageText, "bot");
        setLoadingState(false);
        return;
    }

    console.log("Attempting to get Gemini response for:", messageText);
    try {
        const botResponseText = await getGeminiResponse(messageText);
        console.log("Received raw response from getGeminiResponse:", botResponseText);
        appendMessage(botResponseText, 'bot');
    } catch (error) {
        console.error("Error in sendMessage try block (fetching/processing Gemini response):", error);
        appendMessage(`Sorry, I encountered an error trying to respond. Please check the console for details. (Error: ${error.message})`, 'bot');
    } finally {
        console.log("sendMessage finally block: setting loading state to false.");
        setLoadingState(false);
    }
}

async function getGeminiResponse(userMessage) {
    console.log("getGeminiResponse called with message:", userMessage);
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;
    console.log("Requesting Gemini API URL:", url.replace(API_KEY, "YOUR_API_KEY_HIDDEN")); // Hide key in log

    const payload = {
        contents: [{ parts: [{ text: SYSTEM_INSTRUCTION }, { text: `User query: ${userMessage}` }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 1024 },
        safetySettings: [
            { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
            { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
            { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
            { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" }
        ]
    };
    console.log("Gemini API Payload:", JSON.stringify(payload).substring(0, 500) + "..."); // Log part of payload

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        console.log("Gemini API raw response status:", response.status, response.statusText);

        if (!response.ok) {
            let errorDataText = await response.text(); // Get text first, might not be JSON
            console.error("Gemini API Error Full Response Text:", errorDataText);
            let errorMessage = `API Error ${response.status}: ${response.statusText}.`;
            try {
                const errorDataJson = JSON.parse(errorDataText);
                errorMessage = `API Error ${response.status}: ${errorDataJson.error?.message || errorDataText}`;
            } catch (e) {
                // If parsing as JSON fails, use the text.
                errorMessage = `API Error ${response.status}: ${errorDataText}`;
            }
            throw new Error(errorMessage);
        }

        const data = await response.json();
        console.log("Gemini API Full Response Data:", data);

        if (data.candidates && data.candidates.length > 0 &&
            data.candidates[0].content && data.candidates[0].content.parts &&
            data.candidates[0].content.parts.length > 0) {
            let rawText = data.candidates[0].content.parts[0].text;
            console.log("Gemini API raw text output:", rawText);
            return convertMarkdownToHtml(rawText);
        } else if (data.promptFeedback && data.promptFeedback.blockReason) {
            console.warn("Gemini response blocked:", data.promptFeedback.blockReason, data.promptFeedback.safetyRatings);
            return `I'm sorry, I cannot provide a response to that query due to content policy (${data.promptFeedback.blockReason}). Please try rephrasing your question or ask about a different IT topic.`;
        } else {
            console.warn("Unexpected Gemini response structure:", data);
            throw new Error("Received an unexpected or empty response structure from the AI.");
        }
    } catch (error) {
        console.error("Error during fetch or processing in getGeminiResponse:", error);
        throw error; // Re-throw to be caught by sendMessage's catch block
    }
}

function convertMarkdownToHtml(md) {
    if (typeof md !== 'string') {
        console.warn("Markdown input is not a string, returning empty.", md);
        return "";
    }
    console.log("Converting Markdown to HTML. Input:", md.substring(0, 100) + "...");
    let html = md;

    html = escapeHtml(html);

    // Code blocks (```text ... ```)
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (match, lang, code) => {
        const languageClass = lang ? `language-${lang}` : '';
        return `<pre><code class="${languageClass}">${code.trim()}</code></pre>`;
    });
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>'); // Inline code

    // Bold & Italics (order matters slightly for nested cases if not careful, but usually fine)
    html = html.replace(/\*\*(.*?)\*\*|__(.*?)__/g, '<strong>$1$2</strong>');
    html = html.replace(/\*(.*?)\*|_(.*?)_/g, '<em>$1$2</em>');
    html = html.replace(/~~(.*?)~~/g, '<del>$1</del>'); // Strikethrough

    // Lists (simplified, assumes lists are not interleaved without separation)
    // Unordered lists
    html = html.replace(/^\s*[\*\-\+]\s+(.*)/gm, '<ul><li>$1</li></ul>');
    html = html.replace(/<\/ul>\s*<ul>/g, ''); // Merge adjacent <ul>
    // Ordered lists
    html = html.replace(/^\s*\d+\.\s+(.*)/gm, '<ol><li>$1</li></ol>');
    html = html.replace(/<\/ol>\s*<ol>/g, ''); // Merge adjacent <ol>
    // Refine list items if they got individual <ul> or <ol> wrappers from simple regex
    html = html.replace(/<\/ul><ul><li>/g, '<li>');
    html = html.replace(/<\/ol><ol><li>/g, '<li>');


    // Paragraphs (simple: treat double newlines as paragraph breaks)
    // This is tricky. If Gemini already formats well with single newlines, this might be too much.
    // For now, let's ensure newlines become <br> for general text.
    html = html.replace(/\n\n+/g, '</p><p>'); // Double newlines
    html = html.replace(/\n/g, '<br>'); // Single newlines

    // Cleanup: remove <br> immediately inside/after <p>, <ul>, <ol>, <li>, <pre>
    html = html.replace(/<(p|ul|ol|li|pre)(.*?)><br\s*\/?>/gi, '<$1$2>');
    html = html.replace(/<br\s*\/?>\s*<\/(p|ul|ol|li|pre)>/gi, '</$1>');
    // Add <p> tags if content doesn't seem to be in a block
    // This is complex. Let's rely on <br> for now. If content is not wrapped in p, div takes care of it.
    // If no block tags present, wrap it all in a P tag?
    // if (!html.match(/<(ul|ol|li|p|pre|h[1-6])>/i)) {
    //    html = `<p>${html}</p>`;
    // }
    // Remove leading/trailing <p><br></p> that might be empty.
    html = html.replace(/^<p><br\s*\/?>\s*<\/p>|<p><br\s*\/?>\s*<\/p>$/gi, '');


    console.log("Converted HTML output:", html.substring(0, 100) + "...");
    return html;
}

function escapeHtml(unsafe) {
    if (typeof unsafe !== 'string') return '';
    return unsafe
        .replace(/&/g, "&")
        .replace(/</g, "<")
        .replace(/>/g, ">")
        .replace(/"/g, "&quot;")
            .replace(/'/g, "'");
}

function appendMessage(text, sender) {
    if (!chatBox) {
        console.error("Chatbox element not found in appendMessage.");
        return;
    }
    console.log(`Appending message from ${sender}:`, text.substring(0, 100) + "...");
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', sender);
    messageElement.innerHTML = text;
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function setLoadingState(isLoading) {
    if (!userInput || !sendBtn) {
        console.error("User input or send button not found in setLoadingState.");
        return;
    }
    console.log("Setting loading state to:", isLoading);
    userInput.disabled = isLoading;
    sendBtn.disabled = isLoading;
    const sendButtonText = sendBtn.querySelector('span');
    if (sendButtonText) { // Check if span exists
        if (isLoading) {
            sendButtonText.textContent = '...';
        } else {
            sendButtonText.textContent = 'Send';
            userInput.focus(); // Re-focus only when not loading
        }
    } else {
        console.warn("Send button text span not found.");
    }
}

// Event Listeners
if (userInput) { // Check if userInput exists
    userInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter' && !sendBtn.disabled) {
            console.log("Enter key pressed.");
            event.preventDefault();
            sendMessage();
        }
    });
} else {
    console.error("User input element not found for keypress listener.");
}

// The onclick in HTML is one way; this is another. Good to have one primary way.
// Let's rely on this JS listener primarily and remove the HTML onclick if it causes issues.
// For now, it's fine as long as sendMessage is global.
if (sendBtn) { // Check if sendBtn exists
    // sendBtn.onclick = sendMessage; // This would override the HTML one.
    // If the HTML onclick="sendMessage()" is present, we don't strictly need this,
    // but good practice to manage events in JS. If we keep HTML onclick, make sure sendMessage is global.
    // The original HTML had onclick="sendMessage()". The button also has an ID.
    // Let's ensure our `sendMessage` is available and this listener doesn't conflict.
    // If `sendMessage` is defined globally like it is here, the HTML `onclick` will work.
} else {
    console.error("Send button element not found for click listener.");
}


// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log("DOM fully loaded and parsed.");
    showInitialWelcomeMessage();
    if (userInput) {
        userInput.focus();
    } else {
        console.error("User input element not found for initial focus.");
    }
});

console.log("Script finished loading initial setup.");
// If the HTML onclick="sendMessage()" is used, ensure sendMessage is globally accessible
// (which it is, as it's not inside an IIFE or module without export).