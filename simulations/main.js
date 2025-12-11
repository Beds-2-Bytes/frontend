const url = "https://backend-git-2-beds2bytes-backend.2.rahtiapp.fi/simulations/";
const jwt = localStorage.getItem("jwt");
const simulations = document.getElementById("simulations");

async function getSimsForUser() {
    try {
        const response = await fetch(url, {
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

        data.forEach(sim => {
            console.log(sim);
            simulations.innerHTML += `
            <div class="row" sim_id=${sim.id}>
                <h2>${sim.name}</h2>
                <p>Case: ${sim.case_id}</p>
            </div>`
        });

    } catch (error) {
        console.error("Login failed:", error.message);
    }
}

getSimsForUser()

document.getElementById("simulations").addEventListener("click", (elm) => {
        localStorage.setItem("sim-id", elm.target.parentElement.attributes.sim_id.value)
        window.location.href = "../dashboard"
})

