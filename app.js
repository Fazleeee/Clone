const QUESTIONS = [
  {
    id: "q1",
    listLabel: "Menyalin data ke file teks · saran 35 menit",
    title: "Menyalin data ke file teks",
    timeHint: "Saran waktu: 35 menit",
    description:
      "Baca N (1-50), lalu N baris yang masing-masing berisi nama (tanpa spasi, maksimal 20 karakter) dan nilai bulat (0-100). Simpan semua data dalam array of struct. Buat fungsi yang menerima pointer ke array dan jumlah data; gunakan pointer tersebut untuk menelusuri array dan menulis setiap nama serta nilai ke file teks hasil.txt. Tutup file, buka kembali hasil.txt, lalu tampilkan seluruh isinya ke layar, satu data per baris. Gunakan typedef, struct, array of struct, fungsi, pointer dengan dereferencing, serta iostream, fstream, dan string. Tidak perlu menghitung rata-rata atau status kelulusan.",
    instruction:
      "Tulis program C++ lengkap. Gunakan scope variabel yang tepat. Jangan cetak prompt input. Nilai: algoritma dan konsep 13, pengujian output parsial 10, clean code 2.",
    sampleInput: "3\nBudi 85\nSiti 92\nAndi 78",
    sampleOutput: "Budi 85\nSiti 92\nAndi 78",
    requiredTokens: ["struct", "fstream", "hasil.txt", "main"],
    starterCode: `#include <iostream>
#include <fstream>
using namespace std;

// Konstanta global (jika diperlukan)
// Tipe data buatan (jika diperlukan)
// Prototipe fungsi (jika diperlukan)

int main() {
    // Variabel lokal
    // Input
    // Proses
    // Output
    return 0;
}

// Definisi fungsi
`,
  },
  {
    id: "q2",
    listLabel: "Bilangan prima rekursif · saran 25 menit",
    title: "Bilangan prima rekursif",
    timeHint: "Saran waktu: 25 menit",
    description:
      "Baca sebuah bilangan bulat positif N (1-10000). Buat fungsi rekursif untuk memeriksa apakah suatu bilangan merupakan bilangan prima tanpa menggunakan perulangan di dalam fungsi pengecekan prima tersebut. Tampilkan \"PRIMA\" jika N adalah bilangan prima, atau \"BUKAN PRIMA\" jika bukan bilangan prima. Pada baris berikutnya, tampilkan semua bilangan prima dari 2 hingga N dipisahkan satu spasi, atau \"-\" jika tidak ada. Gunakan fungsi rekursif dengan parameter yang tepat serta iostream.",
    instruction:
      "Tulis program C++ lengkap. Gunakan scope variabel yang tepat. Jangan cetak prompt input. Nilai: algoritma dan konsep 13, pengujian output parsial 10, clean code 2.",
    sampleInput: "10",
    sampleOutput: "BUKAN PRIMA\n2 3 5 7",
    requiredTokens: ["iostream", "return", "main"],
    starterCode: `#include <iostream>
using namespace std;

// Konstanta global (jika diperlukan)
// Tipe data buatan (jika diperlukan)
// Prototipe fungsi (jika diperlukan)

int main() {
    // Variabel lokal
    // Input
    // Proses
    // Output
    return 0;
}

// Definisi fungsi
`,
  },
  {
    id: "q3",
    listLabel: "Diamond padat · saran 15 menit",
    title: "Diamond padat",
    timeHint: "Saran waktu: 15 menit",
    description:
      "Baca sebuah bilangan bulat ganjil positif N (1-29) yang menyatakan tinggi sekaligus lebar maksimum pola belah ketupat (diamond). Cetak pola diamond padat menggunakan karakter '*' dengan spasi di sebelah kiri agar simetris, tanpa spasi berlebih di akhir setiap baris. Gunakan fungsi dan perulangan bersarang untuk mencetak bagian atas dan bawah pola.",
    instruction:
      "Tulis program C++ lengkap. Gunakan scope variabel yang tepat. Jangan cetak prompt input. Nilai: algoritma dan konsep 10, pengujian output parsial 10, clean code 5.",
    sampleInput: "5",
    sampleOutput: "  *\n ***\n*****\n ***\n  *",
    requiredTokens: ["iostream", "for", "main"],
    starterCode: `#include <iostream>
using namespace std;

// Konstanta global (jika diperlukan)
// Tipe data buatan (jika diperlukan)
// Prototipe fungsi (jika diperlukan)

int main() {
    // Variabel lokal
    // Input
    // Proses
    // Output
    return 0;
}

// Definisi fungsi
`,
  },
  {
    id: "q4",
    listLabel: "Sorting dan searching nilai · saran 25 menit",
    title: "Sorting dan searching nilai",
    timeHint: "Saran waktu: 25 menit",
    description:
      "Baca N (1-100), diikuti N bilangan bulat nilai mahasiswa (0-100), lalu sebuah bilangan bulat X yang dicari. Urutkan seluruh nilai secara menaik (ascending) menggunakan algoritma pengurutan yang ditulis sendiri di dalam fungsi (tanpa std::sort). Tampilkan seluruh nilai yang sudah terurut dalam satu baris dipisahkan spasi, lalu pada baris berikutnya tampilkan indeks berbasis 0 pertama ditemukannya X dengan binary search, atau -1 jika tidak ditemukan.",
    instruction:
      "Tulis program C++ lengkap. Gunakan scope variabel yang tepat. Jangan cetak prompt input. Nilai: algoritma dan konsep 13, pengujian output parsial 10, clean code 2.",
    sampleInput: "5\n70 90 60 85 75\n85",
    sampleOutput: "60 70 75 85 90\n3",
    requiredTokens: ["iostream", "main"],
    starterCode: `#include <iostream>
using namespace std;

// Konstanta global (jika diperlukan)
// Tipe data buatan (jika diperlukan)
// Prototipe fungsi (jika diperlukan)

int main() {
    // Variabel lokal
    // Input
    // Proses
    // Output
    return 0;
}

// Definisi fungsi
`,
  },
];

const EXAM_DURATION_SECONDS = 60 * 60; // 60 menit hitung mundur saat halaman dibuka
const STORAGE_KEY = "uas_alpro_answers_v1";

const timerDisplay = document.getElementById("timerDisplay");
const saveStatus = document.getElementById("saveStatus");
const questionList = document.getElementById("questionList");
const questionPanel = document.getElementById("questionPanel");
const codeEditor = document.getElementById("codeEditor");
const runTestBtn = document.getElementById("runTestBtn");
const outputPanel = document.getElementById("outputPanel");
const submitBtn = document.getElementById("submitBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const fullscreenLabel = document.getElementById("fullscreenLabel");
const examTitle = document.getElementById("examTitle");
const submitModal = document.getElementById("submitModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalCancelBtn = document.getElementById("modalCancelBtn");
const modalConfirmBtn = document.getElementById("modalConfirmBtn");

let activeIndex = 0;
let remainingSeconds = EXAM_DURATION_SECONDS;
let isSubmitted = false;
let saveDebounceId = null;
const outputsByQuestion = {};

function loadAnswers() {
  const answers = {};
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    saved = {};
  }
  for (const q of QUESTIONS) {
    answers[q.id] = typeof saved[q.id] === "string" ? saved[q.id] : q.starterCode;
  }
  return answers;
}

const answersByQuestion = loadAnswers();

function pad2(n) {
  return String(n).padStart(2, "0");
}

function formatDuration(totalSeconds) {
  const s = Math.max(0, totalSeconds);
  const hours = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  return `${pad2(hours)}:${pad2(mins)}:${pad2(secs)}`;
}

function formatClockNow() {
  const now = new Date();
  return `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;
}

function persistAnswers() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answersByQuestion));
  } catch {
    // Abaikan jika storage penuh atau diblokir browser
  }
  saveStatus.textContent = `Tersimpan ${formatClockNow()}`;
}

function scheduleSave() {
  clearTimeout(saveDebounceId);
  saveDebounceId = setTimeout(persistAnswers, 500);
}

function renderSidebar() {
  questionList.innerHTML = "";
  QUESTIONS.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "question-item" + (idx === activeIndex ? " is-active" : "");
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", String(idx === activeIndex));
    btn.textContent = q.listLabel;
    btn.title = q.listLabel;
    btn.addEventListener("click", () => selectQuestion(idx));
    questionList.appendChild(btn);
  });
}

function renderQuestionContent(q) {
  questionPanel.innerHTML = "";

  const blocks = [q.title, q.timeHint, q.description, q.instruction];
  for (const text of blocks) {
    const p = document.createElement("p");
    p.className = "q-block";
    p.textContent = text;
    questionPanel.appendChild(p);
  }

  const inLabel = document.createElement("p");
  inLabel.className = "q-block";
  inLabel.textContent = "Contoh input:";
  questionPanel.appendChild(inLabel);

  const inPre = document.createElement("pre");
  inPre.className = "q-sample";
  inPre.textContent = q.sampleInput;
  questionPanel.appendChild(inPre);

  const outLabel = document.createElement("p");
  outLabel.className = "q-block";
  outLabel.textContent = "Contoh output:";
  questionPanel.appendChild(outLabel);

  const outPre = document.createElement("pre");
  outPre.className = "q-sample";
  outPre.textContent = q.sampleOutput;
  questionPanel.appendChild(outPre);

  questionPanel.scrollTop = 0;
}

function selectQuestion(index) {
  if (index < 0 || index >= QUESTIONS.length) return;
  activeIndex = index;
  const q = QUESTIONS[activeIndex];
  renderSidebar();
  renderQuestionContent(q);
  codeEditor.value = answersByQuestion[q.id];
  outputPanel.textContent = outputsByQuestion[q.id] || "";
}

// Editor typing + Tab / Enter indentation
codeEditor.addEventListener("input", () => {
  const q = QUESTIONS[activeIndex];
  answersByQuestion[q.id] = codeEditor.value;
  scheduleSave();
});

codeEditor.addEventListener("keydown", (event) => {
  if (event.key === "Tab") {
    event.preventDefault();
    const start = codeEditor.selectionStart;
    const end = codeEditor.selectionEnd;
    const value = codeEditor.value;

    if (event.shiftKey) {
      const lineStart = value.lastIndexOf("\n", start - 1) + 1;
      if (value.slice(lineStart, lineStart + 4) === "    ") {
        codeEditor.value = value.slice(0, lineStart) + value.slice(lineStart + 4);
        codeEditor.selectionStart = Math.max(lineStart, start - 4);
        codeEditor.selectionEnd = Math.max(lineStart, end - 4);
      }
    } else {
      codeEditor.value = value.slice(0, start) + "    " + value.slice(end);
      codeEditor.selectionStart = codeEditor.selectionEnd = start + 4;
    }
    codeEditor.dispatchEvent(new Event("input"));
    return;
  }

  if (event.key === "Enter") {
    const start = codeEditor.selectionStart;
    const end = codeEditor.selectionEnd;
    if (start === end) {
      const value = codeEditor.value;
      const lineStart = value.lastIndexOf("\n", start - 1) + 1;
      const currentLine = value.slice(lineStart, start);
      const indentMatch = currentLine.match(/^\s*/);
      let indent = indentMatch ? indentMatch[0] : "";
      if (currentLine.trimEnd().endsWith("{")) {
        indent += "    ";
      }
      if (indent.length > 0) {
        event.preventDefault();
        codeEditor.value = value.slice(0, start) + "\n" + indent + value.slice(end);
        const cursor = start + 1 + indent.length;
        codeEditor.selectionStart = codeEditor.selectionEnd = cursor;
        codeEditor.dispatchEvent(new Event("input"));
      }
    }
  }
});

// Client-side public test check (shortcut: static browser check, upgrade with a C++ compiler backend if real execution is needed)
function runPublicTest() {
  const q = QUESTIONS[activeIndex];
  const code = codeEditor.value;
  const trimmed = code.trim();
  const isUnchanged = trimmed === q.starterCode.trim();
  const lines = [];

  lines.push(`[Test Publik] ${q.title}`);

  if (!trimmed) {
    lines.push("Status: GAGAL - Kode jawaban masih kosong.");
  } else {
    const openBraces = (code.match(/\{/g) || []).length;
    const closeBraces = (code.match(/\}/g) || []).length;
    const missing = q.requiredTokens.filter((tok) => !code.includes(tok));

    if (openBraces !== closeBraces) {
      lines.push(`Status: PERINGATAN SINTAKS - Kurung kurawal tidak seimbang ({: ${openBraces}, }: ${closeBraces}).`);
    } else if (missing.length > 0) {
      lines.push(`Status: BELUM LENGKAP - Elemen wajib belum ditemukan: ${missing.join(", ")}.`);
    } else if (isUnchanged) {
      lines.push("Status: TEMPLATE AWAL - Belum ada implementasi logika program.");
    } else {
      lines.push("Status: PEMERIKSAAN STRUKTUR LULUS (mode browser lokal, tanpa kompilator g++).");
      lines.push("");
      lines.push("Contoh Input:");
      lines.push(q.sampleInput);
      lines.push("");
      lines.push("Expected Output:");
      lines.push(q.sampleOutput);
    }
  }

  const result = lines.join("\n");
  outputsByQuestion[q.id] = result;
  outputPanel.textContent = result;
  persistAnswers();
}

runTestBtn.addEventListener("click", runPublicTest);

// Countdown timer (60 menit sejak halaman dibuka)
function updateTimerView() {
  timerDisplay.textContent = formatDuration(remainingSeconds);
  timerDisplay.classList.toggle("is-warn", remainingSeconds <= 300 && remainingSeconds > 60);
  timerDisplay.classList.toggle("is-danger", remainingSeconds <= 60);
}

const timerInterval = setInterval(() => {
  if (isSubmitted) {
    clearInterval(timerInterval);
    return;
  }
  if (remainingSeconds > 0) {
    remainingSeconds -= 1;
    updateTimerView();
  }
  if (remainingSeconds === 0) {
    clearInterval(timerInterval);
    persistAnswers();
    openSubmitModal(true);
  }
}, 1000);

// Submit Modal
function openSubmitModal(autoExpired = false) {
  persistAnswers();
  const modifiedCount = QUESTIONS.filter(
    (q) => answersByQuestion[q.id].trim() !== q.starterCode.trim()
  ).length;

  if (autoExpired) {
    modalTitle.textContent = "Waktu Ujian Habis";
    modalBody.textContent = `Waktu 60 menit telah berakhir.\nSoal dikerjakan: ${modifiedCount} dari ${QUESTIONS.length} soal.\nSemua jawaban terakhir sudah tersimpan.`;
    modalCancelBtn.hidden = true;
    modalConfirmBtn.textContent = "Tutup";
    isSubmitted = true;
    codeEditor.readOnly = true;
    submitBtn.disabled = true;
  } else if (isSubmitted) {
    modalTitle.textContent = "Ujian Sudah Disubmit";
    modalBody.textContent = "Jawaban Anda telah dikumpulkan.";
    modalCancelBtn.hidden = true;
    modalConfirmBtn.textContent = "Tutup";
  } else {
    modalTitle.textContent = "Konfirmasi Submit Ujian";
    modalBody.textContent = `Sisa waktu: ${formatDuration(remainingSeconds)}\nSoal dimodifikasi: ${modifiedCount} dari ${QUESTIONS.length} soal.\n\nYakin ingin mengumpulkan ujian sekarang?`;
    modalCancelBtn.hidden = false;
    modalConfirmBtn.textContent = "Ya, Submit";
  }

  submitModal.hidden = false;
}

submitBtn.addEventListener("click", () => openSubmitModal(false));

modalCancelBtn.addEventListener("click", () => {
  submitModal.hidden = true;
});

modalConfirmBtn.addEventListener("click", () => {
  if (!isSubmitted) {
    isSubmitted = true;
    persistAnswers();
    codeEditor.readOnly = true;
    submitBtn.textContent = "Tersubmit";
    submitBtn.disabled = true;
    clearInterval(timerInterval);
  }
  submitModal.hidden = true;
});

// Fullscreen toggle (supports standard + WebKit/MS prefixes and Alt+Enter shortcut)
function getFullscreenElement() {
  return (
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.msFullscreenElement ||
    null
  );
}

function syncFullscreenButton() {
  const active = Boolean(getFullscreenElement());
  fullscreenLabel.textContent = active ? "Keluar Fullscreen" : "Fullscreen";
  fullscreenBtn.classList.toggle("is-fullscreen", active);
}

async function toggleFullscreen() {
  const root = document.documentElement;
  try {
    if (!getFullscreenElement()) {
      const enter =
        root.requestFullscreen ||
        root.webkitRequestFullscreen ||
        root.msRequestFullscreen;
      if (!enter) throw new Error("unsupported");
      await enter.call(root);
    } else {
      const exit =
        document.exitFullscreen ||
        document.webkitExitFullscreen ||
        document.msExitFullscreen;
      if (exit) await exit.call(document);
    }
    syncFullscreenButton();
  } catch {
    fullscreenLabel.textContent = "Tekan F11 / Fn+F11";
    setTimeout(syncFullscreenButton, 3000);
  }
}

fullscreenBtn.addEventListener("click", toggleFullscreen);
examTitle.addEventListener("dblclick", toggleFullscreen);
document.addEventListener("fullscreenchange", syncFullscreenButton);
document.addEventListener("webkitfullscreenchange", syncFullscreenButton);
document.addEventListener("keydown", (event) => {
  if (event.altKey && event.key === "Enter") {
    event.preventDefault();
    toggleFullscreen();
  }
});

// Init
updateTimerView();
selectQuestion(0);
persistAnswers();
