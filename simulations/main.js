const url = "https://backend-git-2-beds2bytes-backend.2.rahtiapp.fi/";
const jwt = localStorage.getItem("jwt");
const decoded = decodeJwt(jwt);
const role = decoded.role;
const isTeacher = role === "teacher";
const isAdmin = role === "admin";
const simulations = document.getElementById("simulations");
const simulationTitle = document.getElementById("simulations-title");
const simulationsTop = document.getElementById("simulations-top");
const createSimulationBtn = document.getElementById("create-simulation");
const createCaseBtn = document.getElementById("create-case");
const newCase = document.getElementById("new-case");
const newSimulation = document.getElementById("new-simulation");
const submitCaseBtn = document.getElementById("create-new-case");
const submitSimulationBtn = document.getElementById("create-new-simulation")
const submitEditSimulation = document.getElementById("edit-simulation");
const submitviewEditCase = document.getElementById("edit-case");
const cancelCaseCreation = document.getElementById("cancel-new-case");
const cancelSimulationEdit = document.getElementById("cancel-sim-edit");
const cancelSimulationCreation = document.getElementById("cancel-new-simulation");
const cancelSimulationChoosing = document.getElementById("cancel-simulations");


let case_id = null
let sim_id = null

localStorage.setItem("nurse_notes", `NURSING DIAGNOSIS

· FinCC Component

· Nursing Diagnosis

· Problem Specification

NURSING INTERVENTIONS

· Target Goal

· Nursing Intervention

· Implementation Details

OUTCOME

· Action Status`);
localStorage.setItem("phys_notes", `OBSERVATION AND EXAMINATION

· ICF-classification 

· Physiotherapeutic Diagnosis 

· Functional capacity

PHYSIOTHERAPEUTIC INTERVENTIONS 

· Target goal 

· Rehabilitation 

· Implementation

IMPLEMENTATION AND EVALUATION OF REHABILITATION 

· Action status

· Outcome details

· Functional capacity measures`);
localStorage.setItem("ergo_notes", "");

function decodeJwt(jwt) {
    const base64Url = jwt.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(c => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
}

if (!isTeacher && !isAdmin) {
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
            simulations.innerHTML += `
            <div class="row" sim_id=${sim.id}>
                <h2 class="row-title">${sim.name}</h2>
                <p>${sim.case.case_name}</p>
                ${isAdmin ? '<button class="edit">Edit</button><button class="delete">Delete</button>' : ""}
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

async function viewEditCase() {
    simulationTitle.innerText = "Edit case"
    createSimulationBtn.style.display = "none"
    simulations.innerHTML = ""
    newCase.style.display = "block"
    createCaseBtn.style.display = "none"
    cancelSimulationChoosing.style.display = "none"
    submitCaseBtn.style.display = "none"

    try {
        const response = await fetch(url + "cases/" + case_id, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + jwt
            }
        });

        const data = await response.json();

    document.getElementById("case-name").value = data.case_name;
    document.getElementById("patient-name").value = data.patient_name;
    document.getElementById("patient-id").value = data.patient_id;
    document.getElementById("patient-problem").value = data.base_problem;
    document.getElementById("starting-point").value = data.start_point;
    document.getElementById("medication-list").value = data.medication_list;
    document.getElementById("lab-samples").value = data.lab_samples;
    document.getElementById("bt").value = data.base_values.bt;
    document.getElementById("hr").value = data.base_values.hr;
    document.getElementById("gluc").value = data.base_values.gluc;
    document.getElementById("spo2").value = data.base_values.spo2;
    document.getElementById("nibp-low").value = data.base_values.nibp_low;
    document.getElementById("nibp-high").value = data.base_values.nibp_high;
    document.getElementById("ai-summary").value = data.ai_summary;
    document.getElementById("learning-goal").value = data.learning_goals;

    } catch (error) {
        console.error("Getting case info failed:", error.message);
    }
}

async function editCase() {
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
        const response = await fetch(url + "cases/" + case_id, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + jwt
            },
            body: JSON.stringify(body)
        });

        const data = await response.json();
        document.getElementById("server-response").innerText = "Successfully edited case!"
    } catch (error) {
        console.error("Failed to edit case:", error.message);
        document.getElementById("server-response").innerText = "Failed to edit case!"
    }
}

async function viewEditSimulation() {
    simulationTitle.innerText = "Edit simulation"
    createSimulationBtn.style.display = "none"
    createCaseBtn.style.display = "none"
    cancelSimulationChoosing.style.display = "none"
    cancelSimulationCreation.style.display = "none"
    submitSimulationBtn.style.display = "none"
    simulations.innerHTML = ""
    newSimulation.style.display = "block"
    cancelSimulationEdit.style.display = "initial"

    try {
        const response = await fetch(url + "simulations/" + sim_id, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + jwt
            }
        });

        const data = await response.json();

        document.getElementById("sim-name").value = data.name;
        document.getElementById("sim-passphrase").value = data.passphrase ? data.passphrase : "";
    } catch (error) {
        console.error("Getting simulation info failed:", error.message);
    }

    
}

async function editSimulation() {
    const body = {
        "name": document.getElementById("sim-name").value,
        "passphrase": document.getElementById("sim-passphrase").value
    }

    try {
        const response = await fetch(url + "simulations/" + sim_id, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + jwt
            },
            body: JSON.stringify(body)
        });

        const data = await response.json();
        document.getElementById("server-response").innerText = "Successfully edited simulation!"
    } catch (error) {
        console.error("Failed to edit simulation:", error.message);
        document.getElementById("server-response").innerText = "Failed to edit simulation!"
    }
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
            simulations.innerHTML += `
            <div class="sim" case_id=${c[0].id}>
                <h2 case_id=${c[0].id} class="row-title">${c[0].case_name}</h2>
                <p case_id=${c[0].id}>Patient: ${c[0].patient_name}</p>
                ${isAdmin ? '<button class="edit">Edit</button><button class="delete">Delete</button>' : ""}
            </div>`
        });
    } catch (error) {
        console.error("Getting cases failed:", error.message);
    }
}

async function viewnewSimulation(id) {
    createCaseBtn.style.display = "none"
    cancelSimulationChoosing.style.display = "none"
    simulations.innerHTML = ""
    newSimulation.style.display = "block"

    try {
        const response = await fetch(url + "cases/" + id, {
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

        document.getElementById("case-information").innerHTML = `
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

        document.getElementById("server-response").innerText = "Successfully created simulation!"
    }
    catch (error) {
        document.getElementById("server-response").innerText = "Something went wrong with creating the simulation!"
    }
}

async function deleteSimulation(id) {
    try {
        const response = await fetch(url + "simulations/" + id, {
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

async function deleteCase(id) {
    try {
        const response = await fetch(url + "cases/" + id, {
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
        } else if (elm.target.className == "edit") {
            sim_id = elm.target.parentElement.attributes.sim_id.value;
            viewEditSimulation();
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
        } else if (elm.target.className == "edit") {
            case_id = elm.target.parentElement.attributes.case_id.value;
            viewEditCase();
        } else {
            viewnewSimulation(elm.target.attributes.case_id.value)
            case_id = elm.target.attributes.case_id.value
        }
    }
})

function closeAlert() {
    document.querySelector('.alert').remove();
}
  

createSimulationBtn.addEventListener("click", () => {
    if (isTeacher || isAdmin) {
        viewCreateSimulations();
    }
})

createCaseBtn.addEventListener("click", () => {
    if (isAdmin) {
        viewCreateCases();
    }
})

submitCaseBtn.addEventListener("click", () => {
    if (isAdmin) {
        createCase()
        viewCreateSimulations()
    }
})

submitviewEditCase.addEventListener("click", () => {
    if (isAdmin) {
        editCase();
        setTimeout(function () {
            viewCreateSimulations();
            document.getElementById("server-response").innerText = "";
        }, 1000);
    }
})

cancelCaseCreation.addEventListener("click", () => {
    if (isAdmin) {
        viewCreateSimulations();
    }
})

submitSimulationBtn.addEventListener("click", () => {
    if (isTeacher || isAdmin) {
        createSimulation()
        setTimeout(function () {
            location.reload();
        }, 1000);
    }
})

submitEditSimulation.addEventListener("click", () => {
    if (isTeacher || isAdmin) {
        editSimulation();
        setTimeout(function () {
            location.reload();
        }, 1000);
    }
})

cancelSimulationEdit.addEventListener("click", () => {
    if (isTeacher || isAdmin) {
        location.reload()
    }
})

cancelSimulationChoosing.addEventListener("click", () => {
    if (isTeacher || isAdmin) {
        location.reload()
    }
})

cancelSimulationCreation.addEventListener("click", (elm) => {
    if (isTeacher || isAdmin) {
        viewCreateSimulations()
    }
})



