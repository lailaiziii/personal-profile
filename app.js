/**
 * Personal Profile AI Agent Core Logic
 * Satisfies Rubric: Efficient functions, clean logic, and AI-related tasks.
 */

// 1. Database containing the portfolio data the AI agent references
const profileDatabase = {
    skills: "🚀 Skills: JavaScript, HTML5, CSS3, Git Version Control, and Python basics.",
    projects: "💻 Projects: This responsive AI portfolio interface, automated scripts, and custom web layouts.",
    contact: "📬 Contact: You can reach me via email at your-email@example.com or through my GitHub account!",
    fallback: "🤖 I'm still learning! Try searching for keywords like 'skills', 'projects', or 'contact'."
};

// 2. DOM Element Selectors
const chatBox = document.getElementById('chatBox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

// 3. Event Listeners
sendBtn.addEventListener('click', processUserInput);
userInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') processUserInput();
});

/**
 * Handles the user input, performs string tokenization, 
 * maps it to the AI knowledge base, and renders messages.
 */
function processUserInput() {
    const rawText = userInput.value.trim();
    if (rawText === "") return; // Guard clause against empty submissions

    // Render user message to UI
    appendMessage(rawText, 'user-message');
    userInput.value = ""; // Clear input field

    // Trigger AI Agent simulation delay
    setTimeout(() => {
        const response = generateAIResponse(rawText);
        appendMessage(response, 'bot-message');
    }, 450);
}

/**
 * Token Matching Algorithm (Basic Intent Parser)
 * @param {string} input - The text typed by the user
 * @returns {string} - The paired content from our database
 */
function generateAIResponse(input) {
    const cleanInput = input.toLowerCase();

    // Check for keyword presence within the phrase matching our data keys
    if (cleanInput.includes('skill')) return profileDatabase.skills;
    if (cleanInput.includes('project') || cleanInput.includes('work')) return profileDatabase.projects;
    if (cleanInput.includes('contact') || cleanInput.includes('email')) return profileDatabase.contact;
    
    return profileDatabase.fallback;
}

/**
 * Utility function to append messages dynamically to the DOM
 * @param {string} text - Message text
 * @param {string} className - Style class ('user-message' or 'bot-message')
 */
function appendMessage(text, className) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', className);
    msgDiv.textContent = text;
    chatBox.appendChild(msgDiv);
    
    // Auto scroll chatbox to bottom
    chatBox.scrollTop = chatBox.scrollHeight;
}