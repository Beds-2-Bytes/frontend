const url = "https://backend-git-2-beds2bytes-backend.2.rahtiapp.fi/";
const jwt = localStorage.getItem("jwt");
const decoded = decodeJwt(jwt);
const sim_id = localStorage.getItem("sim-id");
const role = decoded.role;
let caseData = {};
let images = [];
let imageIndex = 0;
let heartRate = 0;
const isTeacher = role === "teacher";
const isAdmin = role === "admin";

function decodeJwt(jwt) {
  const base64Url = jwt.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(c => {
    return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
  }).join(''));

  return JSON.parse(jsonPayload);
}

document.querySelectorAll(".gauge").forEach(input => {
  input.readOnly = !isTeacher && !isAdmin;
});

async function getCase(case_id) {
  try {
    const response = await fetch(url + "cases/" + case_id, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + jwt
      }
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("User not found.");
      } else {
        throw new Error("Something went wrong.");
      }
    }

    const data = await response.json();
    caseData = data;

    setGaugeValue('hr-value', data.base_values.hr);
    setGaugeValue('spo2-value', data.base_values.spo2);
    setGaugeValue('nibp-value-low', data.base_values.nibp_low);
    setGaugeValue('nibp-value-high', data.base_values.nibp_high);
    setGaugeValue('glucose-value', data.base_values.gluc);
    setGaugeValue('temp-value', data.base_values.bt);
    heartRate = data.base_values.hr;




  } catch (error) {
    console.error("Getting case info failed:", error.message);
  }
}

async function getSimulation() {
  try {
    const response = await fetch(url + "simulations/" + sim_id, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + jwt
      }
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("User not found.");
      } else {
        throw new Error("Something went wrong.");
      }
    }

    const data = await response.json();

    getCase(data.case_id)

  } catch (error) {
    console.error("Getting simulation info failed:", error.message);
  }
}

getSimulation()

// Call button function
document.getElementById("call_icon").addEventListener("click", () => {
  window.location.href = "msteams:";
});

// Image button function
document.getElementById("picture_icon").addEventListener("click", () => {
  openImagePopup()
})

// Profile button function
document.getElementById("user_icon").addEventListener("click", () => {
  openUserPopup()
})

// Report button function
document.getElementById("report_icon").addEventListener("click", () => {
  openReportPopup()
})

// Close popup
window.onkeydown = function (e) {
  if (e.key == "Escape" && document.querySelector(".popup").style.display == "block") {
    closePopup()
  }
  if (e.key == "Escape" && document.getElementById("image-overlay-div").style.display == "flex") {
    document.getElementById("image-overlay-div").style.display = "none"
  }
}
document.getElementById("popup-exit-icon").addEventListener("click", () => {
  closePopup()
})

function closePopup() {
  document.querySelector(".popup").style.display = "none";
  document.querySelector(".dashboard").style.opacity = "1"
  document.querySelector(".dashboard").style.filter = "none"
  document.getElementById("popup-title").innerHTML = ""
  document.getElementById("popup-content").innerHTML = ""
}

function openUserPopup() {
  document.querySelector(".popup").style.display = "block";
  document.querySelector(".dashboard").style.opacity = "0.5"
  document.querySelector(".dashboard").style.filter = "blur(4px)"

  document.getElementById("popup-title").innerHTML = "Patient Information"
  document.getElementById("popup-content").innerHTML = ""
  document.getElementById("popup-content").innerHTML = `
  <div id="popup-content-user">
                <div id="patient-text-area">
                    <p id="patient-text">${caseData.ai_summary}</p>
                    <p id="ai-notice-text">AI can make mistakes, including about people, so double check it. <a href='https://tietosuoja.fi/en/ai-systems-and-data-protection' target='_blank'>Your privacy and AI https://tietosuoja.fi/en/ai-systems-and-data-protection</a></p>
                </div>
                <div id="patient-info">
                    <img src="user_icon.png" alt="Image of patient">
                    <h3 id="patient-name">${caseData.patient_name}</h3>
                    <p id="patient-id">${caseData.patient_id}</p>
                    <p id="patient-problem">${caseData.base_problem}</p>
                </div>
            </div>`
}

function openReportPopup() {
  document.querySelector(".popup").style.display = "block";
  document.querySelector(".dashboard").style.opacity = "0.5"
  document.querySelector(".dashboard").style.filter = "blur(4px)"

  document.getElementById("popup-title").innerHTML = "Patient Report"
  document.getElementById("popup-content").innerHTML = ""
  document.getElementById("popup-content").innerHTML = `
  <div id="popup-content-report">
    <div class="report-tile">
      <h3 class="report-title">Current Status / Anamnesis</h3>
      <p class="report-text">${caseData.start_point}</p>
    </div>
    <div class="report-tile">
      <h3 class="report-title">Medication list</h3>
      <p class="report-text">${caseData.medication_list}</p>
    </div>
    <div class="report-tile">
      <h3 class="report-title">Labsamples</h3>
      <p class="report-text">${caseData.lab_samples}</p>
    </div>
  </div>`
}

async function openImagePopup() {
  data = await getImages()

  images = data.images;
  imageIndex = 0;

  document.querySelector(".popup").style.display = "block";
  document.querySelector(".dashboard").style.opacity = "0.5"
  document.querySelector(".dashboard").style.filter = "blur(4px)"

  document.getElementById("popup-title").innerHTML = "Image Gallery"
  document.getElementById("popup-content").innerHTML = ""
  if (role == "teacher") {
    document.getElementById("popup-content").innerHTML = `
    <div id="image-upload">
                <label for="upload">Upload an image: </label>
                <input type="file" id="upload" accept="image/*">
                <button id="upload-image" type="button">Upload</button>
                <p id="upload-response"></p>
            </div>`
  }
  document.getElementById("popup-content").innerHTML += `
            <div id="image-gallery">
                <img class="arrow" id="backward-arrow" src="arrow_icon.png" alt="">
                <img id="displayed-image" src="${data.images[0]._url}" alt="">
                <img class="arrow" id="forward-arrow" src="arrow_icon.png" alt="">
            </div>`
}

async function getImages() {
  try {
    const response = await fetch(url + "rooms/" + sim_id + "/images", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + jwt
      }
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Images not found.");
      } else {
        throw new Error("Something went wrong.");
      }
    }

    const data = await response.json();

    return data

  } catch (error) {
    console.error("Getting images failed:", error.message);
  }
}

async function uploadImage() {
  const image = document.getElementById("upload").files[0];
  const formData = new FormData();
  formData.append("file", image);

  try {
    const response = await fetch(url + "rooms/" + sim_id + "/images", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + jwt
      },
      body: formData
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Image not found.");
      } else {
        throw new Error("Something went wrong.");
      }
    } else {
      document.getElementById("upload-response").innerText = "Image uploaded succesfully!"
    }

    const data = await response.json();

    //console.log(data)

  } catch (error) {
    console.error("Posting image failed:", error.message);
  }
}

function updateDisplayedImage() {
  const img = document.getElementById("displayed-image");
  img.src = images[imageIndex]._url;
}

function showImage(img) {
  document.getElementById("image-overlay-div").style.display = "flex"
  document.getElementById("image-overlay").src = img
}

// Eventlistener for image gallery
document.addEventListener("click", (elm) => {
  if (elm.target.id === "backward-arrow") {
    if (imageIndex > 0) {
      imageIndex--;
    } else {
      imageIndex = images.length - 1;
    }
    updateDisplayedImage();
  }
  if (elm.target.id === "forward-arrow") {
    if (imageIndex < images.length - 1) {
      imageIndex++;
    } else {
      imageIndex = 0;
    }
    updateDisplayedImage();
  }
  if (elm.target.id == "upload-image") {
    uploadImage()
  }
  if (elm.target.id == "displayed-image") {
    //(elm.target.src)
    showImage(elm.target.src)
  }
})

const setTimestampBtn = document.getElementById("timestamp-btn");

setTimestampBtn.addEventListener("click", (e) => {
  e.preventDefault();
  let date = new Date();
  let timestamp = `· ${("0" + date.getHours()).slice(-2)}:${("0" + date.getMinutes()).slice(-2)}:${("0" + date.getSeconds()).slice(-2)} - `
  const journal = document.getElementById("journal");
  const start = journal.selectionStart;
  const end = journal.selectionEnd;
  journal.value = journal.value.slice(0, start) + timestamp + journal.value.slice(end);

  const cursorPos = start + timestamp.length;
  journal.setSelectionRange(cursorPos, cursorPos);
  journal.focus();
})

function setGaugeValue(id, value) {
  const gauge = document.getElementById(id);
  gauge.value = value;
}

function setJournal(id, text) {
  const journal = document.getElementById(id);
  journal.textContent = text;
}

const journalSelect = document.getElementById("journal-dropdown");
const journalArea = document.getElementById("journal");
let currentRole = journalSelect.value;

loadJournal(currentRole);

function loadJournal(role) {
  journalArea.value = localStorage.getItem(role);
}

function saveJournal(role) {
  localStorage.setItem(role, journalArea.value);
}

journalSelect.addEventListener("change", (elm) => {
  saveJournal(currentRole);
  currentRole = journalSelect.value;
  loadJournal(currentRole);
});

journalArea.addEventListener("input", () => {
  saveJournal(currentRole);
});

const openMaterialBtn = document.getElementById("material-btn");

openMaterialBtn.addEventListener("click", () => {
  if (currentRole === "nurse_notes") {
    window.open('https://yhteistyotilat.fi/wiki08/display/FLKJ1', '_blank');
  }
  if (currentRole === "ergo_notes") {
    window.open('https://asta.aspa.fi/', '_blank');
  }
  if (currentRole === "phys_notes") {
    window.open('https://www.kuntaliitto.fi/julkaisut/2018/1892-fysioterapianimikkeisto-nomenklatur-fysioterapi', '_blank');
  }
})

const canvas = document.getElementById("ecg");
canvas.width = 300;
canvas.height = 150;

const chart = new SmoothieChart({
  millisPerPixel: 6,
  grid: {
    fillStyle: '#000',
    strokeStyle: 'rgba(0,0,0,0)',
    lineWidth: 0,
    verticalSections: 0,
    millisPerLine: 0
  },
  labels: {
    disabled: true
  }
});

chart.streamTo(canvas);

const series = new TimeSeries();
chart.addTimeSeries(series, {
  strokeStyle: '#00ff00',
  lineWidth: 2,
  interpolation: 'bezier',
  maxValue: 1.5,
  minValue: -0.6
});

const SAMPLE_RATE = 250;
const DT = 1 / SAMPLE_RATE;

let phase = 0;
let lastTime = performance.now();
let accumulator = 0;
let sampleTime = Date.now();

function animate(now) {
  const elapsed = (now - lastTime) / 1000;
  lastTime = now;
  accumulator += elapsed;

  const beatDuration = 60 / heartRate;

  while (accumulator >= DT) {
    phase += DT / beatDuration;
    if (phase >= 1) phase -= 1;

    series.append(sampleTime, ecg(phase));
    sampleTime += DT * 1000;

    accumulator -= DT;
  }

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);


function ecg(t) {
  if (t < 0.12) return 0.15 * Math.sin(Math.PI * t / 0.12);
  if (t < 0.2) return 0;
  if (t < 0.23) return -0.25;
  if (t < 0.25) return 1.2;
  if (t < 0.28) return -0.4;
  if (t < 0.45) return 0;
  if (t < 0.65) {
    return 0.35 * Math.sin(Math.PI * (t - 0.45) / 0.2);
  }
  return 0;
}





