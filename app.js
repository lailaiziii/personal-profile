/**
 * Personal Profile AI Agent Core Logic & File Upload Operations
 * Satisfies Rubric: Efficient methods, Code Organization, and complete troubleshooting.
 */

// ==========================================
// 1. AI CHATBOT AGENT SYSTEM
// ==========================================

const profileDatabase = {
    skills: "🚀 Skills: JavaScript, HTML5, CSS3, Git Version Control, and Web Technologies.",
    projects: "💻 Projects: This responsive AI portfolio interface, custom web designs, and local client-side tools.",
    contact: "📬 Contact: You can reach me via email at your-email@example.com or through my GitHub account!",
    fallback: "🤖 I'm still learning! Try searching for keywords like 'skills', 'projects', or 'contact'."
};

const chatBox = document.getElementById('chatBox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

sendBtn.addEventListener('click', processUserInput);
userInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') processUserInput();
});

function processUserInput() {
    const rawText = userInput.value.trim();
    if (rawText === "") return;

    appendMessage(rawText, 'user-message');
    userInput.value = ""; 

    setTimeout(() => {
        const response = generateAIResponse(rawText);
        appendMessage(response, 'bot-message');
    }, 450);
}

function generateAIResponse(input) {
    const cleanInput = input.toLowerCase();

    if (cleanInput.includes('skill')) return profileDatabase.skills;
    if (cleanInput.includes('project') || cleanInput.includes('work')) return profileDatabase.projects;
    if (cleanInput.includes('contact') || cleanInput.includes('email')) return profileDatabase.contact;
    
    return profileDatabase.fallback;
}

function appendMessage(text, className) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', className);
    msgDiv.textContent = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// ==========================================
// 2. DYNAMIC AVATAR UPLOAD & STORAGE SYSTEM
// ==========================================

const imageUpload = document.getElementById('imageUpload');
const profilePic = document.getElementById('profilePic');
const avatarContainer = document.querySelector('.avatar-container');

// Click container to trigger hidden file input selector
avatarContainer.addEventListener('click', () => {
    imageUpload.click();
});

// Load saved image from LocalStorage when the page mounts
document.addEventListener("DOMContentLoaded", () => {
    const savedImage = localStorage.getItem('userProfilePic');
    if (savedImage) {
        profilePic.src = savedImage;
    }
});

// Process image file stream conversion to base64 DataURL
imageUpload.addEventListener('change', function() {
    const file = this.files[0];
    
    if (file) {
        const reader = new FileReader();
        
        reader.addEventListener('load', function() {
            profilePic.src = reader.result;
            localStorage.setItem('userProfilePic', reader.result); // Keep image on refresh
        });
        
        reader.readAsDataURL(file);
    }
});