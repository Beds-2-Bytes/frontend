const token = localStorage.getItem("jwt");

const socket = new WebSocket(`wss://backend-git-2-beds2bytes-backend.2.rahtiapp.fi/ws?token=${token}&room=${sim_id}`);

socket.onopen = function (event) {
    console.log("Connected")
};

socket.onmessage = function (event) {
    const response = JSON.parse(event.data);
    console.log(response);
    saveJournal(currentRole);
    currentRole = response.payload.role;
    loadJournal(currentRole);
    document.getElementById(response.payload.id).value = response.payload.message;
    if (response.payload.id == "hr-value") {
        heartRate = response.payload.message;
    }
};

socket.onclose = function (event) {
    console.log("Disconnected")
};

gauges = document.querySelectorAll(".gauge");

gauges.forEach(gauge => {
    gauge.addEventListener("change", (elm) => {
        if (elm.target.id == "hr-value") {
            heartRate = elm.target.value;
        }
        const msg = {
            "type": "update",
            "payload": { "id": elm.target.id, "message": elm.target.value, "role": currentRole }
        }
        socket.send(JSON.stringify(msg));
    });
});

journal = document.getElementById("journal");
journal.addEventListener("input", (elm) => {
    const msg = {
        "type": "update",
        "payload": { "id": elm.target.id, "message": elm.target.value, "role": currentRole }
    }
    socket.send(JSON.stringify(msg));
});

function changeRole(elm) {
    const msg = {
        "type": "update",
        "payload": { "id": elm.target.id, "message": elm.target.value, "role": currentRole }
    }
    socket.send(JSON.stringify(msg));
}