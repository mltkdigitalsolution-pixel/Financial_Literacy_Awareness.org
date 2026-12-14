let language = "en";
let currentQuestion = 0;
let score = 0;

const questions = [
{
q: "What is the purpose of saving money?",
options: ["Wasting money", "Future needs", "Shopping only"],
answer: 1
},
{
q: "What is an ATM used for?",
options: ["Withdrawing money", "Cooking", "Studying"],
answer: 0
},
{
q: "What does OTP mean?",
options: ["One Time Password", "Open Transfer Payment", "Online Tax Process"],
answer: 0
},
{
q: "Should you share your ATM PIN?",
options: ["Yes", "No", "Sometimes"],
answer: 1
},
{
q: "What is a bank account?",
options: ["A place to keep money", "A shopping centre", "A school"],
answer: 0
},
{
q: "What is a loan?",
options: ["Borrowed money", "Free money", "Gift"],
answer: 0
},
{
q: "What is digital payment?",
options: ["Electronic payment", "Cash only", "Cheque only"],
answer: 0
},
{
q: "What is interest?",
options: ["Extra money earned or paid", "A bank card", "A password"],
answer: 0
},
{
q: "Which is a safe banking practice?",
options: ["Sharing OTP", "Using a secure PIN", "Sharing passwords"],
answer: 1
},
{
q: "Why should we prepare a budget?",
options: ["To manage money", "To waste money", "To avoid saving"],
answer: 0
}
];

function getData(key) {
return JSON.parse(localStorage.getItem(key) || "[]");
}

function saveData(key, data) {
localStorage.setItem(key, JSON.stringify(data));
}

// LANGUAGE

function changeLanguage() {
language = language === "en" ? "kn" : "en";

document.getElementById("title").innerText =
    language === "en" ?
    "Financial Literacy Awareness" :
    "ಆರ್ಥಿಕ ಸಾಕ್ಷರತೆ ಅರಿವು";

document.getElementById("subtitle").innerText =
    language === "en" ?
    "Empowering Rural Households" :
    "ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳ ಸಬಲೀಕರಣ";

document.querySelectorAll("nav button").forEach(button => {
    button.innerText =
        button.getAttribute(language === "en" ? "data-en" : "data-kn");
});

showPage("home");

}

// PAGE NAVIGATION

function showPage(page) {
let content = document.getElementById("content");

if (page === "home") {
    content.innerHTML = `
    <h2>${language === "en" ? "Welcome to Financial Literacy" : "ಆರ್ಥಿಕ ಸಾಕ್ಷರತೆಗೆ ಸ್ವಾಗತ"}</h2>
    <p>${language === "en" ? "Learn how to save money and manage finances." : "ಹಣ ಉಳಿಸುವುದು ಮತ್ತು ನಿರ್ವಹಿಸುವುದನ್ನು ಕಲಿಯಿರಿ."}</p>

    <div class="card">
        <h3>🏦 Banking</h3>
        <p>Learn about bank accounts.</p>
    </div>

    <div class="card">
        <h3>💰 Savings</h3>
        <p>Calculate your savings.</p>
    </div>

    <div class="card">
        <h3>📱 Digital Payments</h3>
        <p>Learn safe digital payments.</p>
    </div>

    <div class="card">
        <h3>📚 Financial Education</h3>
        <p>Improve your financial knowledge.</p>
    </div>

    <h3>Our Goal</h3>
    <p>To improve financial awareness among rural households.</p>
    `;
}

else if (page === "login") {
    content.innerHTML = `
    <h2>Login / Registration</h2>

    <input id="username" placeholder="Enter Name">
    <input id="email" type="email" placeholder="Enter Email">
    <input id="password" type="password" placeholder="Enter Password">

    <br>
    <button onclick="register()">Register</button>
    <button onclick="login()">Login</button>

    <p id="result" class="result"></p>
    `;
}

else if (page === "banking") {
    content.innerHTML = `
    <h2>Banking & Savings</h2>
    <div class="card"><h3>Bank Account</h3><p>A safe place to deposit money.</p></div>
    <div class="card"><h3>ATM</h3><p>Used to withdraw money and check balances.</p></div>
    <div class="card"><h3>Digital Payments</h3><p>Make payments electronically.</p></div>
    <div class="card"><h3>Safety</h3><p>Never share your PIN, OTP or password.</p></div>
    `;
}

else if (page === "savings") {
    content.innerHTML = `
    <h2>Savings Calculator</h2>
    <input type="number" id="monthly" placeholder="Monthly Savings (₹)">
    <input type="number" id="months" placeholder="Number of Months">
    <br>
    <button onclick="calculateSavings()">Calculate</button>
    <h3 id="savingResult" class="result"></h3>
    `;
}

else if (page === "loan") {
    content.innerHTML = `
    <h2>Loan EMI Calculator</h2>
    <input type="number" id="amount" placeholder="Loan Amount (₹)">
    <input type="number" id="rate" placeholder="Annual Interest Rate (%)">
    <input type="number" id="years" placeholder="Loan Period (Years)">
    <br>
    <button onclick="calculateLoan()">Calculate EMI</button>
    <h3 id="loanResult" class="result"></h3>
    <p>Estimated EMI only. Actual loan terms depend on the lender.</p>
    `;
}

else if (page === "schemes") {
    content.innerHTML = `
    <h2>Government Financial Schemes</h2>

    <div class="scheme">
        <h3>1. Pradhan Mantri Jan Dhan Yojana (PMJDY)</h3>
        <p>Provides access to basic bank accounts and financial services. Eligible accounts have no minimum balance requirement.</p>
        <a href="https://www.pmjdy.gov.in/" target="_blank">Official Website</a>
    </div>

    <div class="scheme">
        <h3>2. Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)</h3>
        <p>A renewable life insurance scheme for eligible bank account holders aged 18–50.</p>
        <a href="https://jansuraksha.gov.in/" target="_blank">Official Website</a>
    </div>

    <div class="scheme">
        <h3>3. Pradhan Mantri Suraksha Bima Yojana (PMSBY)</h3>
        <p>A renewable accident insurance scheme for eligible bank account holders aged 18–70.</p>
        <a href="https://jansuraksha.gov.in/" target="_blank">Official Website</a>
    </div>

    <div class="scheme">
        <h3>4. Atal Pension Yojana (APY)</h3>
        <p>A contributory pension scheme for eligible subscribers, generally aged 18–40, offering a guaranteed minimum pension after age 60.</p>
        <a href="https://www.npscra.nsdl.co.in/scheme-details.php" target="_blank">Scheme Details</a>
    </div>

    <div class="scheme">
        <h3>5. Pradhan Mantri Mudra Yojana (PMMY)</h3>
        <p>Provides institutional loans to eligible small businesses for income-generating activities.</p>
        <a href="https://www.mudra.org.in/" target="_blank">Official Website</a>
    </div>

    <p><b>Note:</b> Eligibility, benefits and conditions may change. Contact a bank or the official scheme website before applying.</p>
    `;
}

else if (page === "quiz") {
    currentQuestion = 0;
    score = 0;
    showQuestion();
}

else if (page === "videos") {
    content.innerHTML = `
    <h2>Financial Awareness Videos</h2>
    <p>Learn about banking, savings and digital payments.</p>
    <p>Visit the RBI financial education resources:</p>
    <a href="https://www.rbi.org.in/" target="_blank">Reserve Bank of India</a>
    <p>You can also add verified educational video links here.</p>
    `;
}

else if (page === "feedback") {
    content.innerHTML = `
    <h2>Feedback Form</h2>
    <input id="feedbackName" placeholder="Your Name">
    <br>
    <textarea id="message" placeholder="Write Your Feedback"></textarea>
    <br>
    <button onclick="submitFeedback()">Submit</button>
    <p id="feedbackResult" class="result"></p>
    `;
}

else if (page === "admin") {
    content.innerHTML = `
    <h2>Admin Dashboard</h2>
    <p>Demo admin password: <b>admin123</b></p>
    <input type="password" id="adminPassword" placeholder="Enter Admin Password">
    <button onclick="openAdmin()">Login as Admin</button>
    <div id="adminData"></div>
    `;
}

}

// REGISTRATION

function register() {
let name = document.getElementById("username").value.trim();
let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value;

if (!name || !email || !password) {
    document.getElementById("result").innerText = "Please fill all details.";
    return;
}

let users = getData("users");

if (users.some(user => user.email === email)) {
    document.getElementById("result").innerText = "Email already registered.";
    return;
}

users.push({ name, email });
saveData("users", users);

localStorage.setItem("userEmail", email);

document.getElementById("result").innerText = "Registration Successful!";

}

// LOGIN

function login() {
let email = document.getElementById("email").value.trim();
let users = getData("users");

let user = users.find(item => item.email === email);

document.getElementById("result").innerText =
    user ? "Login Successful! Welcome " + user.name :
    "Please Register First.";

}

// SAVINGS CALCULATOR

function calculateSavings() {
let monthly = Number(document.getElementById("monthly").value);
let months = Number(document.getElementById("months").value);

if (monthly <= 0 || months <= 0 ||
    !Number.isFinite(monthly) || !Number.isFinite(months)) {
    alert("Enter valid values.");
    return;
}

let total = monthly * months;

document.getElementById("savingResult").innerText =
    "Total Savings: ₹" + total.toLocaleString("en-IN");

}

// LOAN CALCULATOR

function calculateLoan() {
let amount = Number(document.getElementById("amount").value);
let rate = Number(document.getElementById("rate").value);
let years = Number(document.getElementById("years").value);

if (amount <= 0 || rate < 0 || years <= 0 ||
    !Number.isFinite(amount) || !Number.isFinite(rate) ||
    !Number.isFinite(years)) {
    alert("Enter valid values.");
    return;
}

let months = years * 12;
let r = rate / 1200;

let emi = r === 0 ? amount / months :
    amount * r * Math.pow(1 + r, months) /
    (Math.pow(1 + r, months) - 1);

document.getElementById("loanResult").innerText =
    "Monthly EMI: ₹" + emi.toFixed(2);

}

// QUIZ

function showQuestion() {
let content = document.getElementById("content");

if (currentQuestion >= questions.length) {
    content.innerHTML = `
    <h2>Quiz Completed!</h2>
    <h3>Your Score: ${score} / ${questions.length}</h3>
    <p>${score >= 7 ? "Excellent! Great financial knowledge." : "Good try! Keep learning."}</p>
    <button onclick="showPage('quiz')">Try Again</button>
    `;
    return;
}

let q = questions[currentQuestion];

content.innerHTML = `
<h2>Financial Awareness Quiz</h2>
<p>Question ${currentQuestion + 1} of ${questions.length}</p>
<h3>${q.q}</h3>
${q.options.map((option, index) =>
    `<button onclick="answerQuestion(${index})">${option}</button>`
).join("")}
`;

}

function answerQuestion(answer) {
if (answer === questions[currentQuestion].answer) {
score++;
}

currentQuestion++;
showQuestion();

}

// FEEDBACK

function submitFeedback() {
let name = document.getElementById("feedbackName").value.trim();
let message = document.getElementById("message").value.trim();

if (!name || !message) {
    alert("Please enter all details.");
    return;
}

let feedbacks = getData("feedbacks");

feedbacks.push({
    name: name,
    message: message,
    date: new Date().toLocaleString()
});

saveData("feedbacks", feedbacks);

document.getElementById("feedbackResult").innerText =
    "Thank you for your feedback!";

}

// ADMIN DASHBOARD

function openAdmin() {
let password = document.getElementById("adminPassword").value;

if (password !== "admin123") {
    alert("Incorrect Admin Password.");
    return;
}

let users = getData("users");
let feedbacks = getData("feedbacks");

let html = `
<h2>Admin Dashboard</h2>

<div class="card">
    <h3>Total Users</h3>
    <h2>${users.length}</h2>
</div>

<div class="card">
    <h3>Total Feedback</h3>
    <h2>${feedbacks.length}</h2>
</div>

<h3>Registered Users</h3>
`;

if (users.length === 0) {
    html += "<p>No registered users.</p>";
}

users.forEach(user => {
    html += `<p>${escapeHTML(user.name)} - ${escapeHTML(user.email)}</p>`;
});

html += "<h3>Feedback Messages</h3>";

if (feedbacks.length === 0) {
    html += "<p>No feedback submitted.</p>";
}

feedbacks.forEach(item => {
    html += `
    <div class="scheme">
        <b>${escapeHTML(item.name)}</b>
        <p>${escapeHTML(item.message)}</p>
        <small>${escapeHTML(item.date || "")}</small>
    </div>
    `;
});

html += `
<h3>App Statistics</h3>
<div class="chart">
    <p>Registered Users</p>
    <div class="bar" style="width:${Math.min(users.length * 10, 100)}%">
        ${users.length}
    </div>

    <p>Feedback Received</p>
    <div class="bar" style="width:${Math.min(feedbacks.length * 10, 100)}%">
        ${feedbacks.length}
    </div>
</div>
`;

document.getElementById("adminData").innerHTML = html;

}

// BASIC HTML OUTPUT PROTECTION

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };

        return entities[character];
    });
}
// OPEN HOME PAGE

showPage("home");