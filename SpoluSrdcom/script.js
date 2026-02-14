// ===============================
// 1️⃣ 1000 KOMPLIMENTOV (generátor)
// ===============================

const complimentStart = [
"Si úžasná", "Si výnimočná", "Si silná", "Si nádherná", "Si inteligentná",
"Si inšpirujúca", "Si láskavá", "Si odvážna", "Si talentovaná", "Si jedinečná"
];

const complimentEnd = [
"a svet je lepší, pretože existuješ.",
"a máš neuveriteľnú hodnotu.",
"a dokážeš veľké veci.",
"a si dôležitejšia než si myslíš.",
"a tvoja energia je krásna.",
"a tvoj úsmev dokáže meniť dni.",
"a si svetlom pre ostatných.",
"a máš krásne srdce.",
"a si silnejšia než tvoje pochybnosti.",
"a patríš sem."
];

function generateCompliment() {
let start = complimentStart[Math.floor(Math.random() * complimentStart.length)];
let end = complimentEnd[Math.floor(Math.random() * complimentEnd.length)];
return start + " " + end;
}

if (document.getElementById("compliment")) {
document.getElementById("compliment").innerText = generateCompliment();
}


// ===============================
// 2️⃣ NÁHODNÉ TELEFÓNNE ČÍSLO
// ===============================

function generatePhoneNumber() {
let number = "+421 9";
for (let i = 0; i < 7; i++) {
number += Math.floor(Math.random() * 10);
}
return number;
}

if (document.getElementById("phoneNumber")) {
document.getElementById("phoneNumber").innerText = generatePhoneNumber();
}


// ===============================
// 3️⃣ PRESMEROVANIA
// ===============================

function goRegister() {
window.location.href = "register.html";
}

function goLogin() {
window.location.href = "login.html";
}

function goChat() {
window.location.href = "chat.html";
}


// ===============================
// 4️⃣ REGISTRÁCIA
// ===============================

function register() {
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

if (email === "" || password === "") {
alert("Vyplň všetky polia.");
return;
}

localStorage.setItem("userEmail", email);
localStorage.setItem("userPassword", password);

alert("Registrácia úspešná!");
window.location.href = "login.html";
}


// ===============================
// 5️⃣ PRIHLÁSENIE
// ===============================

function login() {
let email = document.getElementById("loginEmail").value;
let password = document.getElementById("loginPassword").value;

let savedEmail = localStorage.getItem("userEmail");
let savedPassword = localStorage.getItem("userPassword");

if (email === savedEmail && password === savedPassword) {
alert("Prihlásenie úspešné!");
window.location.href = "app.html";
} else {
alert("Nesprávne prihlasovacie údaje.");
}
}


// ===============================
// 6️⃣ DOTAZNÍK & MATCHING
// ===============================
// ===============================
// 6️⃣ DOTAZNÍK & MATCHING (OPRAVENÉ)
// ===============================

function finishQuiz() {
    // vyber všetky selecty s menom "q"
    const answers = document.querySelectorAll('select[name="q"]');
    let score = 0;

    answers.forEach(select => {
        score += parseInt(select.value);
    });

    // simulovaný matching algoritmus
    let matches, percent;

    if(score <= 3){
        matches = Math.floor(Math.random()*5)+1;
        percent = 60 + Math.floor(Math.random()*20);
    } else if(score <=7){
        matches = Math.floor(Math.random()*10)+5;
        percent = 70 + Math.floor(Math.random()*20);
    } else {
        matches = Math.floor(Math.random()*15)+10;
        percent = 80 + Math.floor(Math.random()*20);
    }

    // uloženie do localStorage
    localStorage.setItem("score", score);
    localStorage.setItem("matches", matches);
    localStorage.setItem("matchPercent", percent);

    // presmerovanie na results.html
    window.location.href = "results.html";
}
// ===============================
// 7️⃣ SIMULOVANÝ CHAT
// ===============================

function sendMessage() {
let input = document.getElementById("messageInput");
let chatBox = document.getElementById("chatBox");

if (input.value.trim() === "") return;

let userMessage = document.createElement("p");
userMessage.innerText = "Ty: " + input.value;
chatBox.appendChild(userMessage);

let autoReply = document.createElement("p");
autoReply.innerText = "Podpora: Som tu pre teba 💜";
chatBox.appendChild(autoReply);

input.value = "";
chatBox.scrollTop = chatBox.scrollHeight;
}

