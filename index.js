// ===== CHARACTER POOLS =====
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "~`!@#$%^&*()_-+={[}]|:;<>.?/";

// ===== STATE =====
let passwords = ["", ""];

// ===== DOM REFERENCES =====
const slider = document.getElementById("lengthSlider");
const lengthVal = document.getElementById("lengthVal");
const generateBtn = document.getElementById("generateBtn");
const toggleNumbers = document.getElementById("toggleNumbers");
const toggleSymbols = document.getElementById("toggleSymbols");
const pw1El = document.getElementById("pw1");
const pw2El = document.getElementById("pw2");
const toast = document.getElementById("toast");

// ===== SLIDER: update displayed length =====
slider.addEventListener("input", function () {
  lengthVal.textContent = slider.value;
});

// ===== TOGGLES =====
toggleNumbers.addEventListener("click", function () {
  toggleNumbers.classList.toggle("active");
});

toggleSymbols.addEventListener("click", function () {
  toggleSymbols.classList.toggle("active");
});

// ===== GENERATE PASSWORDS =====
generateBtn.addEventListener("click", generatePasswords);

function generatePasswords() {
  const len = parseInt(slider.value);
  const useNumbers = toggleNumbers.classList.contains("active");
  const useSymbols = toggleSymbols.classList.contains("active");

  // Build character pool based on toggles
  let pool = letters;
  if (useNumbers) pool += numbers;
  if (useSymbols) pool += symbols;

  // Generate two passwords
  passwords[0] = buildPassword(pool, len);
  passwords[1] = buildPassword(pool, len);

  // Display them
  pw1El.textContent = passwords[0];
  pw2El.textContent = passwords[1];
}

function buildPassword(pool, len) {
  let pw = "";
  for (let i = 0; i < len; i++) {
    const randomIndex = Math.floor(Math.random() * pool.length);
    pw += pool[randomIndex];
  }
  return pw;
}

// ===== COPY ON CLICK =====
function copyPassword(index) {
  const pw = passwords[index];
  if (!pw || pw === "—") return;

  navigator.clipboard.writeText(pw).then(function () {
    showToast("Copied!");
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 2000);
}

// ===== AUTO-GENERATE ON LOAD =====
generatePasswords();