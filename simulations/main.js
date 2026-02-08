const url = "https://backend-git-2-beds2bytes-backend.2.rahtiapp.fi/";
const jwt = localStorage.getItem("jwt");
const decoded = decodeJwt(jwt);
const role = decoded.role;
const isTeacher = role === "teacher";
const simulations = document.getElementById("simulations");
const simulationTitle = document.getElementById("simulations-title");
const simulationsTop = document.getElementById("simulations-top");
const createSimulationBtn = document.getElementById("create-simulation");
const createCaseBtn = document.getElementById("create-case");
const newCase = document.getElementById("new-case");
const newSimulation = document.getElementById("new-simulation");
const submitCaseBtn = document.getElementById("create-new-case");
const submitSimulationBtn = document.getElementById("create-new-simulation")
const cancelCaseCreation = document.getElementById("cancel-new-case");
const cancelSimulationCreation = document.getElementById("cancel-new-simulation");
const cancelSimulationChoosing = document.getElementById("cancel-simulations");


let case_id = null

localStorage.setItem("nurse_notes", `NURSING DIAGNOSIS

· FinCC Component (e.g., pain, circulation, breathing)

· Nursing Diagnosis (reason of care)

· Problem Specification (e.g. Sharp pain in incision area, aggravated by movement)

NURSING INTERVENTIONS

· Target Goal (e.g. Pain level < 3/10 within 1 hour)

· Nursing Intervention (e.g., pain medication)

· Implementation Details (e.g. Administered Paracetamol 1g IV. Positioned patient for comfort).

OUTCOME

· Action Status (the outcome of the care plan, eg. planned, implemented, cancelled)`);
localStorage.setItem("phys_notes", `OBSERVATION AND EXAMINATION (ICF-classifcation) 

· ICF-classification (eg. Body function, activities, participation) 

· Physiotherapeutic Diagnosis (reason of care) 

· Functional capacity (eg. Physical, mental, cognitive, environment)

PHYSIOTHERAPEUTIC INTERVENTIONS 

· Target goal (eg. less pain and more mobility in the knee) 

· Rehabilitation 

· Implementation (mid-evaluation and final evaluation)

IMPLEMENTATION AND EVALUATION OF REHABILITATION 

· Action status: 

· Outcome details: 

· Functional capacity measures:`);
localStorage.setItem("ergo_notes", "");

function decodeJwt(jwt) {
    const base64Url = jwt.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(c => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
}

if (!isTeacher) {
    createSimulationBtn.style.display = "none";
}

async function getSimsForUser() {
    try {
        const response = await fetch(url + "simulations/", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + jwt
            }
        });

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("No simulations found.");
            } else {
                throw new Error("Something went wrong.");
            }
        }

        const data = await response.json();

        data.forEach(sim => {
            console.log(sim);
            simulations.innerHTML += `
            <div class="row" sim_id=${sim.id}>
                <h2 class="row-title">${sim.name}</h2>
                <p>Case: ${sim.case_id}</p>
                ${isTeacher ? '<button class="delete">Delete</button>' : ""}
            </div>`
        });

    } catch (error) {
        console.error("Getting simulations failed:", error.message);
    }
}

function viewCreateCases() {
    simulationTitle.innerText = "Create a new case"
    createSimulationBtn.style.display = "none"
    simulations.innerHTML = ""
    newCase.style.display = "block"
    createCaseBtn.style.display = "none"
    cancelSimulationChoosing.style.display = "none"
}

async function viewCreateSimulations() {
    simulationTitle.innerText = "Create a new simulation"
    createSimulationBtn.style.display = "none"
    newCase.style.display = "none"
    newSimulation.style.display = "none"
    simulations.innerHTML = ""
    createCaseBtn.style.display = "block"
    cancelSimulationChoosing.style.display = "block"

    try {
        const response = await fetch(url + "cases/", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + jwt
            }
        });

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("No cases found.");
            } else {
                throw new Error("Something went wrong.");
            }
        }

        const data = await response.json();

        data.forEach(c => {
            console.log(c[0]);
            simulations.innerHTML += `
            <div class="sim" case_id=${c[0].id}>
                <h2 case_id=${c[0].id} class="row-title">${c[0].case_name}</h2>
                <p case_id=${c[0].id}>Patient: ${c[0].patient_name}</p>
                ${isTeacher ? '<button class="delete">Delete</button>' : ""}
            </div>`
        });
    } catch (error) {
        console.error("Getting cases failed:", error.message);
    }
}

async function viewnewSimulation(case_id) {
    createCaseBtn.style.display = "none"
    cancelSimulationChoosing.style.display = "none"
    simulations.innerHTML = ""
    newSimulation.style.display = "block"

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
                throw new Error("No cases found.");
            } else {
                throw new Error("Something went wrong.");
            }
        }

        const data = await response.json();

        document.getElementById("case-information").innerHTML += `
        <p>${data.case_name}</p>
        <p>${data.patient_name} (${data.patient_id})</p>
        `

    } catch (error) {
        console.error("Getting the case failed:", error.message);
    }
}

async function createCase() {

    const body = {
        "user_id": decoded.sub,
        "case_name": document.getElementById("case-name").value,
        "patient_name": document.getElementById("patient-name").value,
        "patient_id": document.getElementById("patient-id").value,
        "base_problem": document.getElementById("patient-problem").value,
        "start_point": document.getElementById("starting-point").value,
        "medication_list": document.getElementById("medication-list").value,
        "lab_samples": document.getElementById("lab-samples").value,
        "base_values": {
            "bt": document.getElementById("bt").value,
            "hr": document.getElementById("hr").value,
            "gluc": document.getElementById("gluc").value,
            "spo2": document.getElementById("spo2").value,
            "nibp_low": document.getElementById("nibp-low").value,
            "nibp_high": document.getElementById("nibp-high").value
        },
        "ai_summary": document.getElementById("ai-summary").value,
        "learning_goals": document.getElementById("learning-goal").value
    }

    try {
        const response = await fetch(url + "cases/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + jwt
            },
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("Data not found.");
            } else {
                throw new Error("Something went wrong.");
            }
        } else {

        }

        const data = await response.json();

        console.log(data)
    }
    catch (error) {

    }
}

async function createSimulation() {

    const body = {
        "case_id": case_id,
        "name": document.getElementById("sim-name").value,
        "passphrase": document.getElementById("sim-passphrase").value,
        "nurse_notes": "",
        "ergo_notes": "",
        "phys_notes": "",
        "state": true
    }

    try {
        const response = await fetch(url + "simulations/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + jwt
            },
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("Data not found.");
            } else {
                throw new Error("Something went wrong.");
            }
        } else {

        }

        const data = await response.json();

        console.log(data)
        document.getElementById("server-response").innerText = "Successfully created simulation!"
    }
    catch (error) {
        document.getElementById("server-response").innerText = "Something went wrong with creating the simulation!"
    }
}

async function deleteSimulation(sim_id) {
    try {
        const response = await fetch(url + "simulations/" + sim_id, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + jwt
            }
        });

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("Data not found.");
            } else {
                throw new Error("Something went wrong.");
            }
        } else {

        }

        const data = await response.json();

        console.log(data)

        closeAlert();
        document.getElementById("server-response").innerText = "Successfully removed simulation!"
        setTimeout(function () {
            location.reload();
        }, 1000);
    }
    catch (error) {
        document.getElementById("server-response").innerText = "Something went wrong with removing the simulation!"
    }
}

async function deleteCase(case_id) {
    try {
        const response = await fetch(url + "cases/" + case_id, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + jwt
            }
        });

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("Data not found.");
            } else {
                throw new Error("Something went wrong.");
            }
        } else {

        }

        const data = await response.json();

        console.log(data)

        closeAlert();
        document.getElementById("server-response").innerText = "Successfully removed case!"
        setTimeout(function () {
            viewCreateSimulations();
            document.getElementById("server-response").innerText = ""
        }, 1000);
    }
    catch (error) {
        document.getElementById("server-response").innerText = "Something went wrong with removing the case!"
    }
}

getSimsForUser()

simulations.addEventListener("click", (elm) => {
    if (elm.target.parentElement.className == "row") {
        if (elm.target.className == "delete") {
            if (document.querySelector('.alert')){
                closeAlert();
            }
            simulations.innerHTML += `
            <div class="alert">
                <p>Are you sure you want to delete ${elm.target.parentElement.children[0].innerText}?</p>
                <button style="background:red;color:white" onclick="deleteSimulation(${elm.target.parentElement.attributes.sim_id.value})">Delete</button>
                <button onclick="closeAlert()">Cancel</button>
            </div>`
        } else {
            localStorage.setItem("sim-id", elm.target.parentElement.attributes.sim_id.value)
            window.location.href = "../dashboard"
        }
    }
    if (elm.target.parentElement.className == "sim") {
        if (elm.target.className == "delete") {
            if (document.querySelector('.alert')){
                closeAlert();
            }
            simulations.innerHTML += `
            <div class="alert">
                <p>Are you sure you want to delete ${elm.target.parentElement.children[0].innerText}?</p>
                <button style="background:red;color:white" onclick="deleteCase(${elm.target.parentElement.attributes.case_id.value})">Delete</button>
                <button onclick="closeAlert()">Cancel</button>
            </div>`
        } else {
            viewnewSimulation(elm.target.attributes.case_id.value)
            case_id = elm.target.attributes.case_id.value
        }
    }
})

function closeAlert() {
    document.querySelector('.alert').remove();
}
  

createSimulationBtn.addEventListener("click", (elm) => {
    if (isTeacher) {
        viewCreateSimulations();
    }
})

createCaseBtn.addEventListener("click", () => {
    if (isTeacher) {
        viewCreateCases();
    }
})

submitCaseBtn.addEventListener("click", (elm) => {
    if (isTeacher) {
        createCase()
        viewCreateSimulations()
    }
})

cancelCaseCreation.addEventListener("click", () => {
    if (isTeacher) {
        viewCreateSimulations()
    }
})

submitSimulationBtn.addEventListener("click", () => {
    if (isTeacher) {
        createSimulation()
        setTimeout(function () {
            location.reload();
        }, 1000);
    }
})

cancelSimulationChoosing.addEventListener("click", () => {
    if (isTeacher) {
        location.reload()
    }
})

cancelSimulationCreation.addEventListener("click", () => {
    if (isTeacher) {
        viewCreateSimulations()
    }
})



