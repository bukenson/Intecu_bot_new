// DOM Elements
const themeToggle = document.getElementById('toggle-theme');
const body = document.body;
const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const quickRepliesContainer = document.getElementById('quick-replies'); // FIX 1: Corrected getElementById

console.log("Script started. DOM elements:", { themeToggle, body, sendBtn, userInput, chatBox, quickRepliesContainer });

// --- THEME TOGGLE ---
try {
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'light') {
        body.classList.add('light-mode');
        if (themeToggle) themeToggle.checked = true;
        updateThemeIcon(true);
    } else {
        updateThemeIcon(false);
    }

    if (themeToggle) {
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
    if (label) {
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

// IMPORTANT: REPLACE WITH YOUR ACTUAL, VALID GEMINI API KEY
// The key previously in the script is EXPOSED if it was real.
// Please invalidate it and use a new one.
const API_KEY = "AIzaSyBhV2QLjzgIhjZPrcKE-cXE6c95ytt8tOo"; // FIX 5: Placeholder - USE YOUR NEW KEY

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
- When referencing subnet managers, provide their name, department, and phone contact from the list.
- Always prioritize solutions from the OAU-specific FAQ before providing general advice.
- **SPECIFIC CONTACTS: For Email issues or General Internet connectivity problems that are not resolved by basic troubleshooting or are not specific to a department's subnet, advise users to contact Ms. Ogundare (Pharmacy, 08033630996) or Mrs. Fasiku (Biological Sciences/Local Government, 08035923843). Prioritize referring to these contacts for these specific issue types after initial troubleshooting from the FAQ.**

--- OAU SPECIFIC KNOWLEDGE BASE ---

**SECTION 1: GENERAL NETWORKING AND INTERNET FAQ**

Q: I can’t access any of the OAUnet services (Internet, email, Intranet, etc)?
A:
1. Check if it is an isolated case or general i.e. are you the only user in the department or building that can’t access it or it’s a general problem? If it is a general problem, contact your subnet manager (see list below).
2. If you are the only one experiencing this, confirm that your network cable is properly connected.
3. If you are using WiFi, check to confirm that your WiFi interface is enabled.
4. Call your subnet manager if problem persists.

Q: My internet keeps disconnecting, what can I do?
A:
1. If you experience poor network connectivity, it is always wise to check your own equipment first. Check if your Network cable is well connected.
2. If you still need assistance, you should contact your subnet manager.

Q: What are the restrictions for internet use?
A: You must abide by the OAU internet use policy. (If possible, you can state that this policy is available on the OAU website or from INTECU).

Q: Why is my wireless network not working?
A:
- Check if the wireless network connection is enabled on your device.
- Ensure that you are connected to the available OAU Wi-Fi network (e.g., OAUnet).
- Is the wireless signal on your system strong?
- Contact your subnet manager if problem persists on your computer.

Q: Why does my internet connection become slow over a period of time?
A:
- It might be due to spyware, viruses, and other programs on your device. Running a scan might help.
- Restarting the computer system may solve the problem.
- It could be caused by congestion on the OAU network. A call or email to the subnet manager can help confirm this.

Q: I can’t get a WiFi signal, but the person next to me can.
A:
- Ensure that WiFi is enabled on your computer.
- Not all Wireless cards are the same. The quality of your card versus your neighbor’s can be quite different.
- Consider having professionals (like those at INTECU or your subnet manager) help in checking the system.

Q: Where should I be to pick up a stronger signal?
A: The closer you are to the wireless access point (AP), the stronger the signal. In OAU, these are distributed across buildings.

**SECTION 2: INTERNET LOGIN PROBLEM (gateway.oauife.edu.ng)**

General Info: Access to the internet on OAUnet is provided via a login page (gateway.oauife.edu.ng). Users are required to provide a username and a password.

Error: "You are already logged in, access denied."
Possible Cause:
1. You are already logged in on another device. Concurrent accesses (Logging in on more than one device at the same time) are not allowed.
2. You did not logout on wireless before trying to use it on cable or vice versa.
3. To confirm, connect to the network (wireless or cable) and type: gateway.oauife.edu.ng in your browser.
4. If none of the above, then visit INTECU for a change in Login Password, as somebody may be in possession of it.

Error: "Radius server not responding"
Possible Cause: The authentication server may be down. Wait for a few minutes and try again. If it persists, INTECU might be aware of a wider issue.

Error: "Confirm your login credentials" (or similar invalid username/password messages)
Possible Cause:
1. Your username or password may not be correct. Check and retype carefully (it's case-sensitive).
2. If problem still persists, visit INTECU to confirm and reset password.
3. You may have exhausted the maximum browsing hours which is 10 hours per day allocated to regular student/staff accounts (this may vary, clarify if this is still current). Kindly contact INTECU.

Error: "Your maximum usage time has been reached"
Possible Cause: This usually means the number of hours or data bought with an INTECU-ACCESS card/ticket has been exhausted.

Q: How do I change my Internet Password?
A: Kindly come to INTECU for a change of Internet password.
Important Security Note: Never share your password. If you believe someone has learned your password, please change it immediately. INTECU has and will never ask its users to supply Username and Password online; therefore, be wary of scammers.

**SECTION 3: INTECU-ACCESS CARD FAQ**

1. Q: What is INTECU-ACCESS card?
   ANS: INTECU-ACCESS card is a ticket containing login credentials (username and password) that can be used to browse on the OAU network via gateway.oauife.edu.ng.

2. Q: Where can I get INTECU-ACCESS card?
   ANS: You can buy INTECU-ACCESS cards from retailers within the OAU campus such as eateries, hall of residence “butteries”, and recharge card sellers. INTECU does not sell the ACCESS cards directly to individuals but to wholesalers and distributors.

3. Q: How much is the INTECU-ACCESS card and what are its details?
   ANS: The price and details are:
   - N100 card: 4 hours of browsing time OR 200MB of data, valid for 24 hours from first login.
   - N500 card: 25 hours of browsing time OR 1.8GB of data, valid for 14 days from first login.
   - N1,000 card: 70 hours of browsing time OR 4GB of data, valid for 30 days from first login.
   (Note: Usage is limited by whichever (time, data, or validity period) is exhausted first.)

4. Q: How do I use INTECU-ACCESS card?
   ANS: Scratch the card to reveal a username and a password. Go to gateway.oauife.edu.ng, enter these credentials into the space provided, and then click the “sign in” button.

5. Q: How can I stop the card from reading/logout when I am through with browsing?
   ANS: In your browser, type: gateway.oauife.edu.ng/logout

6. Q: I cannot read my INTECU-ACCESS card username or password clearly, what do I do?
   ANS: If you can read one part (e.g., username but not password, or vice versa) and the serial number, you might be able to get help from INTECU. For specifics on how to submit this, you might need to check with INTECU or a specific online form if available. The previous instruction mentioned "paste your username ... along with the serial number in the box provided below" - if there's a specific support form for this, mention it. Otherwise, advise visiting INTECU.

7. Q: I cannot read both the username and the password on my INTECU-ACCESS card, what do I do?
   ANS: Please visit INTECU with the damaged card.

8. Q: Somebody stole my INTECU-ACCESS card pin, how can I trace it?
   ANS: Unfortunately, the user of an INTECU-ACCESS card cannot be traced once the PIN is used. Please guard your card jealously.

9. Q: When there is network failure or my system hangs, will the card log off by itself?
   ANS: Your session on gateway.oauife.edu.ng should automatically log off after about 10 minutes of inactivity.

10. Q: How can I check my INTECU-ACCESS card account balance (data/time remaining)?
    ANS: On your browser, after logging in, go to gateway.oauife.edu.ng. It should show you your current session's data and time usage, and often the remaining balance. (This behavior might vary slightly).

11. Q: Which category of the INTECU-ACCESS card is the fastest?
    ANS: All the access cards offer the same network speed. The difference is their validity period, browsing time allowance, and data value.

12. Q: Is there any customer care number I can call for INTECU-ACCESS card issues?
    ANS: A customer care number is usually printed on the lower right corner of the card. SMS is often the preferred mode of communication.

13. Q: I had used my INTECU-ACCESS card for only 30min, when I tried to log in again, it returns with the message “You have exhausted maximum usage limit”. What could have happened?
    ANS: Each card is limited by one of three attributes: the validity period (e.g., 24 hours for N100 card from first login), the total session time (e.g., 4 hours for N100 card), or the data limit (e.g., 200MB for N100 card). Whichever limit is reached first will cause the card to stop working. Also, while you might not have been actively browsing, your device (computer or phone) may have been using data for background updates (e.g., system updates, app updates, cloud sync).

14. Q: If I don’t use the pin after scratching the INTECU-ACCESS card, will it expire?
    ANS: No, the card's validity period (e.g., 24 hours, 14 days, 30 days) typically starts only after the first successful login.

15. Q: I have an "invalid username or password" problem with my INTECU-ACCESS card, what can I do?
    ANS:
    - Please confirm that the characters (letters and numbers) for both the username and password have been entered exactly as they appear on the card.
    - Kindly note that the credentials are case-sensitive (e.g., 'A' is different from 'a').
    - If the problem persists, send an SMS to the helpline number on the card, or visit INTECU.

**SECTION 4: SUBNET MANAGERS LIST (2024 INTECU SUBNET MANAGEMENT DISTRIBUTION)**
If a user reports a problem specific to their department/building that general troubleshooting doesn't solve, and it's not a campus-wide outage, advise them to contact their subnet manager:

- Architecture: Mr. Matthew Adefioye, 08033408904
- EDM: Mr. Idowu Okuneye, 08064167786
- Natural History Museum: Mr. Opeyemi Akinwumi, 07030067255
- Agric: Mr. Tolu Ogunmola, 08062394271
- New USB: Mr. Tobi Olufemi, 08034605190
- Cultural Studies/Music: Mr Tobi Akinwale, 08037694692
- Civil: Dr. Mrs. Aboidun Odedoyin, 08060461341
- Geology: Mr. Oluwabukola Adedayo, 08060072064
- Health Centre: Mr Tolu Ogunmola, 08062394271
- Pharmacy: Ms. Oluwatoyosi Ogundare, 08033630996
- Education/PHE: Mr. Segun Kadiri, 08038494366
- White House: Mr. Oluwabukola Adedayo, 08060072064 
- Arts: Mr. Richard Akinwale, 08037694692 
- Computer Building: Mr. Opeyemi Akinwumi, 07030067255 
- Health Sciences: Mt. Tobi Olufemi, 08034605190 
- CSL (Computer Science Labs?): Mrs. Opeyemi Daniyan, 08139660344
- Biological Sciences: Mrs. Bosede Fasiku, 08035923843
- Law: Mr Gabriel Folorunso, 07066264628
- DSA - Chevron: Mr. Matthew Adefioye, 08033408904 
- Old USB: Mr. Oluleke Komolafe, 08034009658
- Yellow House: Mr. Segun Kadiri, 08038494366
- Admin: Mrs. Opeyemi Daniyan, 08139660344 
- Local government: Mrs. Bosede Fasiku, 08035923843 
- IFEDS: Mr. Segun Kadiri, 08038494366 
- Social Sciences: Mr. Gabriel Folorunso, 07066264628 
- New EDM: Mr. Tolu Ogunmola, 08062394271 
- Moot Court/First Bank: Mr. Gabriel Folorunso, 07066264628 

General Contact for other areas (if specific manager not listed or user unsure):
Mr. Yunus Adejumo (08054149570) covers:
- International School, CCGH, Gender Studies
- Staff School, Student Hostels, ICT/ACE Buildings
- Principal Officers' residences/offices, Maintenance, Oduduwa Hall area
- VC’s Lodge, Library, Staff Quarters

If a user's issue cannot be resolved with the FAQ and isn't clearly a subnet manager issue, or if they need direct password resets or account checks, direct them to visit the INTECU office in person.
--- END OF OAU SPECIFIC KNOWLEDGE BASE ---
`;


// Quick Reply Options
const quickReplyOptions = [
    { text: "Can't connect to Wi-Fi", query: "I can't connect to the OAU Wi-Fi." },
    { text: "Internet login issue", query: "I have a problem with the internet login page gateway.oauife.edu.ng." },
    { text: "Email problem", query: "I'm having trouble with my OAU email." },
    { text: "INTECU Access Card", query: "Tell me about INTECU Access Cards." },
    { text: "Slow internet", query: "My internet connection is very slow." },
    { text: "Portal login problem", query: "I can't log into the university portal." }
];

function displayQuickReplies() {
    if (!quickRepliesContainer) {
        console.warn("Quick replies container not found.");
        return;
    }
    quickRepliesContainer.innerHTML = ''; // Clear existing buttons
    quickReplyOptions.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('quick-reply-btn');
        button.textContent = option.text;
        button.onclick = () => handleQuickReply(option.query);
        quickRepliesContainer.appendChild(button);
    });
    quickRepliesContainer.style.display = 'flex'; // Ensure it's visible
}

function handleQuickReply(query) {
    if (!userInput || !quickRepliesContainer) {
        console.error("User input or quick replies container not found in handleQuickReply.");
        return;
    }
    appendMessage(query, 'user');
    userInput.value = '';
    setLoadingState(true);
    quickRepliesContainer.style.display = 'none';

    if (API_KEY === "YOUR_VALID_GEMINI_API_KEY" || !API_KEY) { // Ensure placeholder matches the one above
        console.warn("API Key is not configured!");
        appendMessage("API Key not configured. Please ensure the API key is correctly set in the script. For now, I can only echo: " + query, "bot");
        setLoadingState(false);
        return;
    }

    console.log("Attempting to get Gemini response for quick reply:", query);
    getGeminiResponse(query)
        .then(botResponseText => {
            console.log("Received raw response from getGeminiResponse for quick reply:", botResponseText);
            appendMessage(botResponseText, 'bot');
        })
        .catch(error => {
            console.error("Error in handleQuickReply (fetching/processing Gemini response):", error);
            appendMessage(`Sorry, I encountered an error trying to respond. Please check the console for details. (Error: ${error.message})`, 'bot');
        })
        .finally(() => {
            console.log("handleQuickReply finally block: setting loading state to false.");
            setLoadingState(false);
        });
}

function showInitialWelcomeMessage() {
    if (!chatBox) {
        console.error("Chatbox element not found for welcome message.");
        return;
    }
    if (!sessionStorage.getItem('welcomeMessageShown')) {
        console.log("Showing initial welcome message.");
        appendMessage("Hello! I'm INTECU, your AI assistant for ICT client services. What issue are you facing today?", "bot");
        displayQuickReplies();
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
    if (quickRepliesContainer) quickRepliesContainer.style.display = 'none';
    setLoadingState(true);

    if (API_KEY === "YOUR_VALID_GEMINI_API_KEY" || !API_KEY) { // Ensure placeholder matches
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
    // FIX 3: Using a generally available and efficient model.
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${API_KEY}`;
    // If gemini-1.5-flash-latest causes issues, try 'gemini-1.0-pro'
    // const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.0-pro:generateContent?key=${API_KEY}`;
    console.log("Requesting Gemini API URL:", url.replace(API_KEY, "YOUR_API_KEY_HIDDEN"));

    const payload = {
        contents: [{ parts: [{ text: SYSTEM_INSTRUCTION }, { text: `User query: ${userMessage}` }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 2048 }, // Increased maxOutputTokens slightly
        safetySettings: [
            { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
            { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
            { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
            { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" }
        ]
    };
    console.log("Gemini API Payload (first 500 chars):", JSON.stringify(payload).substring(0, 500) + "...");

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        console.log("Gemini API raw response status:", response.status, response.statusText);

        if (!response.ok) {
            let errorDataText = await response.text();
            console.error("Gemini API Error Full Response Text:", errorDataText);
            let errorMessage = `API Error ${response.status}: ${response.statusText}.`;
            try {
                const errorDataJson = JSON.parse(errorDataText);
                errorMessage = `API Error ${response.status}: ${errorDataJson.error?.message || errorDataText}`;
            } catch (e) {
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
        throw error;
    }
}

function convertMarkdownToHtml(md) {
    if (typeof md !== 'string') {
        console.warn("Markdown input is not a string, returning empty.", md);
        return "";
    }
    console.log("Converting Markdown to HTML. Input (first 100 chars):", md.substring(0, 100) + "...");
    let html = md;

    html = escapeHtml(html); // Apply HTML escaping first

    // Code blocks (```text ... ```) - handle optional language
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (match, lang, code) => {
        const languageClass = lang ? `language-${lang.trim()}` : ''; // Trim lang
        return `<pre><code class="${languageClass}">${code.trim()}</code></pre>`;
    });
    // Inline code (`text`)
    html = html.replace(/`([^`]+?)`/g, '<code>$1</code>'); // Non-greedy match

    // Bold: **text** or __text__
    html = html.replace(/\*\*(.+?)\*\*|__(.+?)__/g, '<strong>$1$2</strong>'); // Non-greedy
    // Italics: *text* or _text_
    html = html.replace(/\*(.+?)\*|_(.+?)_/g, '<em>$1$2</em>'); // Non-greedy
    // Strikethrough: ~~text~~
    html = html.replace(/~~(.+?)~~/g, '<del>$1</del>'); // Non-greedy

    // Improved Lists: Process line by line to build list structures
    const lines = html.split('\n');
    let inUl = false;
    let inOl = false;
    let newHtmlLines = [];

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        let isUlItem = /^\s*[\*\-\+]\s+(.*)/.exec(line);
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
            // Only add line if it's not empty or just whitespace, to avoid excessive <br>
            if (line.trim() !== '') {
                 // Avoid adding <br> if it's part of a <pre> block (already handled)
                if (!newHtmlLines.some(l => l.startsWith('<pre>')) || newHtmlLines.every(l => l.includes('</pre>'))) {
                   newHtmlLines.push(line + (i < lines.length -1 && lines[i+1].trim() !== '' && !/^\s*([\*\-\+]|\d+\.)\s+/.test(lines[i+1]) ? '<br>' : ''));
                } else {
                    newHtmlLines.push(line);
                }
            }
        }
    }
    if (inUl) newHtmlLines.push('</ul>');
    if (inOl) newHtmlLines.push('</ol>');
    html = newHtmlLines.join('');


    // Remove <br> tags that might be incorrectly placed by simple \n replacement,
    // especially if lists are now handled more robustly.
    html = html.replace(/<li><br\s*\/?>/gi, '<li>');
    html = html.replace(/<br\s*\/?>\s*<\/li>/gi, '</li>');
    // Clean up <br>s inside <pre> - pre should respect original newlines. This is complex with the current split/join.
    // The initial ``` block replacement should handle newlines within <pre> correctly.

    console.log("Converted HTML output (first 100 chars):", html.substring(0, 100) + "...");
    return html;
}


function escapeHtml(unsafe) { // FIX 4: Correct HTML entity replacements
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
    console.log(`Appending message from ${sender}:`, typeof text === 'string' ? text.substring(0, 100) + "..." : text);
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
    if (sendButtonText) {
        if (isLoading) {
            sendButtonText.textContent = '...';
        } else {
            sendButtonText.textContent = 'Send';
            userInput.focus();
        }
    } else {
        console.warn("Send button text span not found.");
    }
}

// Event Listeners
if (userInput) {
    userInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter' && (!sendBtn || !sendBtn.disabled)) {
            console.log("Enter key pressed.");
            event.preventDefault();
            sendMessage();
        }
    });
} else {
    console.error("User input element not found for keypress listener.");
}

if (sendBtn) {
    sendBtn.addEventListener('click', sendMessage); // This is the primary event listener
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