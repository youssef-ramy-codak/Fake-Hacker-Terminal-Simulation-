let matrixRunning = false;
let matrixInterval;

function startHack() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let log = document.getElementById("log");

  log.innerHTML = "";

  // 🔥 شرط الرقم 11 رقم
  if (phone.length !== 11 || isNaN(phone)) {
    alert("Phone number must be exactly 11 digits!");
    return;
  }

  // 🔥 تشغيل الماتريكس
  startMatrix();

  let messages = [
    "Connecting to server...",
    "Scanning device...",
    "Bypassing security layers...",
    "User detected: " + name,
    "Phone number: " + phone,
    "Extracting data...",
    "Decrypting files...",
    "Accessing system core...",
    "SYSTEM BREACH DETECTED...",
    "HACKING COMPLETED SUCCESSFULLY 😈"
  ];

  let i = 0;

  function showLogs() {
    if (i < messages.length) {
      log.innerHTML += "> " + messages[i] + "<br>";

      // 🔥 لما نوصل لآخر رسالة نوقف الماتريكس
      if (messages[i].includes("SUCCESSFULLY")) {
        stopMatrix();
      }

      i++;
      setTimeout(showLogs, 800);
    }
  }

  showLogs();
}

/* 🔥 تشغيل Matrix */
function startMatrix() {
  if (matrixRunning) return;
  matrixRunning = true;

  let matrix = document.getElementById("matrix");
  matrix.innerHTML = "";

  let cols = Math.floor(window.innerWidth / 18);

  for (let i = 0; i < cols; i++) {
    let col = document.createElement("div");
    col.classList.add("column");

    col.style.left = i * 18 + "px";
    col.style.opacity = "0.8";

    matrix.appendChild(col);

    let text = "";

    matrixInterval = setInterval(() => {
      // 🔥 أصفار + 1 عشوائي
      let num = Math.random() > 0.5 ? "0" : "1";
      text += num + "<br>";

      // reset عشان يستمر
      if (text.length > 2500) {
        text = "";
      }

      col.innerHTML = text;
    }, Math.random() * 70 + 40);
  }
}

/* 🔥 إيقاف Matrix */
function stopMatrix() {
  matrixRunning = false;

  clearInterval(matrixInterval);

  let columns = document.querySelectorAll(".column");

  columns.forEach(col => {
    col.style.opacity = "0.1";
  });

  // 🔥 رسالة نجاح إضافية في النص
  let log = document.getElementById("log");
  log.innerHTML += "<br><span style='color:#00ff00;font-weight:bold'>✔ SYSTEM STATUS: SUCCESS</span>";
}