const url = "https://backend-git-2-beds2bytes-backend.2.rahtiapp.fi/";
const jwt = localStorage.getItem("jwt");
const sim_id = localStorage.getItem("sim-id");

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

async function getUserInfo() {
  try {
    const response = await fetch(url + "users/me", {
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

    if (data.role == "teacher") {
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

  } catch (error) {
    console.error("Getting user info failed:", error.message);
  }
}

getSimulation()
getUserInfo()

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
setJournal('journal', 'Some test text')





