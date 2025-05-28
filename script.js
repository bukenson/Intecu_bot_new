// Ensure this script is loaded after the DOM is ready
// or place it at the end of your body tag.

const themeToggle = document.getElementById('toggle-theme');
const body = document.body;
const sendBtn = document.getElementById('send-btn'); // For disabling during response
const userInput = document.getElementById('user-input'); // For focus and enter key
const chatBox = document.getElementById('chat-box'); // For scrolling

// --- THEME TOGGLE ---
// Check for saved theme preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'light') {
    body.classList.add('light-mode');
    themeToggle.checked = true;
    updateThemeIcon(true);
} else {
    // Default is dark, so no class needed initially, but icon needs update
    updateThemeIcon(false);
}

themeToggle.addEventListener('change', () => {
    body.classList.toggle('light-mode');
    let theme = 'dark'; // Assuming default is dark
    if (body.classList.contains('light-mode')) {
        theme = 'light';
    }
    localStorage.setItem('theme', theme);
    updateThemeIcon(body.classList.contains('light-mode'));
});

function updateThemeIcon(isLightMode) {
    const label = document.querySelector('.theme-toggle label');
    if (isLightMode) {
        label.textContent = '☀️'; // Sun for light mode
    } else {
        label.textContent = '🌙'; // Moon for dark mode
    }
}


// --- CHAT FUNCTIONALITY (Placeholder - use your existing logic) ---
function sendMessage() {
    const messageText = userInput.value.trim();
    if (messageText === '') return;

    appendMessage(messageText, 'user');
    userInput.value = '';
    userInput.disabled = true;
    sendBtn.disabled = true;
    sendBtn.querySelector('span').textContent = '...';


    // Simulate bot response
    setTimeout(() => {
        // Replace with actual bot response logic
        let botResponse = "I'm processing your request about: " + messageText;
        if (messageText.toLowerCase().includes("osi")) {
            botResponse = `Ah, the OSI model! It has 7 layers:
            <ul>
                <li>Physical</li>
                <li>Data Link</li>
                <li>Network</li>
                <li>Transport</li>
                <li>Session</li>
                <li>Presentation</li>
                <li>Application</li>
            </ul>
            Which layer are you interested in?`;
        } else if (messageText.toLowerCase().includes("tcp")) {
            botResponse = `TCP (Transmission Control Protocol) is a connection-oriented protocol.
            <ol>
                <li>It ensures reliable data delivery.</li>
                <li>Uses a three-way handshake.</li>
                <li>Manages flow control.</li>
            </ol>
            Do you want to know about UDP?`;
        }
        appendMessage(botResponse, 'bot');
        userInput.disabled = false;
        sendBtn.disabled = false;
        sendBtn.querySelector('span').textContent = 'Send';
        userInput.focus();
    }, 1500);
}

function appendMessage(text, sender) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', sender);
    messageElement.innerHTML = text; // Use innerHTML to render lists correctly
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll
}

userInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission if it's in a form
        sendMessage();
    }
});

// Initial focus on input
userInput.focus();

// --- Example initial message from bot ---
// (Moved example messages to HTML for initial preview)
// appendMessage("Hello! I'm INTECU, your networking assistant. How can I help you today?", "bot");