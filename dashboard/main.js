const url = "https://backend-git-2-beds2bytes-backend.2.rahtiapp.fi/";
const jwt = localStorage.getItem("jwt");
const sim_id = localStorage.getItem("sim-id");
const role = localStorage.getItem("role");

if (role == "teacher") {
  input_fields = document.querySelectorAll("input");
  span_fields = document.querySelectorAll("span");
  input_fields.forEach(elm => {
    elm.style.display = "block"
  });
  span_fields.forEach(elm => {
    elm.style.display = "none"
  });
} else {
  input_fields = document.querySelectorAll("input");
  span_fields = document.querySelectorAll("span");
  input_fields.forEach(elm => {
    elm.style.display = "none"
  });
  span_fields.forEach(elm => {
    elm.style.display = "block"
  });
}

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

    console.log(data)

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

    console.log(data)
    getCase(data.case_id)

  } catch (error) {
    console.error("Getting simulation info failed:", error.message);
  }
}

//getSimulation()

// Call button function
document.getElementById("call_icon").addEventListener("click", () => {
  window.location.href = "msteams:";
});

// Image button function
document.getElementById("picture_icon").addEventListener("click", () => {
  document.querySelector(".popup").style.display = "block";
  document.querySelector(".dashboard").style.opacity = "0.5"
  document.querySelector(".dashboard").style.filter = "blur(5px)"

  document.getElementById("popup-title").innerHTML = "Image Gallery"
})

// Profile button function
document.getElementById("user_icon").addEventListener("click", () => {
  openUserPopup()
})

// Close popup
window.onkeydown = function (e) {
  if (e.keyCode == "27" && document.querySelector(".popup").style.display == "block") {
    closePopup()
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
  document.querySelector(".dashboard").style.filter = "blur(5px)"

  document.getElementById("popup-title").innerHTML = "Patient information"
  document.getElementById("popup-content").innerHTML = `
  <div id="popup-content-user">
                <div id="patient-text-area">
                    <p id="patient-text">Potilas on tullut päivystykseen pitkittyneen kuumeilun vuoksi. Nyt viime
                        päivinä on kehittynyt myös hengenahdistusta, yskä vaivannut myös. Potilas makaa paareilla, HT
                        koholla, väsynyt. Kokee hengittämisen raskaaksi, pientä pistosta oikealla rinnalla. A: Auki B:
                        HF 30/min, Sp02 90% huone ilmalla, HÄ rohisee oikealla C: RR 154/72, p. 118 sr, iho lämmin ja
                        kuiva D: GCS 15, puhuu lauseita E: t.oto 39,1, VS 6,8</p>
                </div>
                <div id="patient-info">
                    <img src="user_icon.png" alt="Image of patient">
                    <h3 id="patient-name">Marianne Laine</h3>
                    <p id="patient-id">140272-121T</p>
                    <p id="patient-problem">Breathing problems, fever</p>
                </div>
            </div>`
}

function setGaugeValue(id, value) {
  const gauge = document.getElementById(id);
  gauge.value = value;
}

function setJournal(id, text) {
  const journal = document.getElementById(id);
  journal.textContent = text;
}

// Set Value
setGaugeValue('ekg-value', 96)
setGaugeValue('st-value', 94);
setGaugeValue('spo2-value', 94);
setGaugeValue('nibp-value', 124);
setGaugeValue('glucose-value', 37);
setGaugeValue('temp-value', 37.5);

// Set Journal
setJournal('journal', '')





