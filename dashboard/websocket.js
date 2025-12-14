const token = localStorage.getItem("jwt");

const socket = new WebSocket(`wss://backend-git-2-beds2bytes-backend.2.rahtiapp.fi/ws?token=${token}&room=1`);

socket.onopen = function(event) {
    console.log("Connected")
};

socket.onmessage = function(event) {
    const response = JSON.parse(event.data);
    console.log(document.getElementById(response.payload.id))
    document.getElementById(response.payload.id).value = response.payload.message;
};

socket.onclose = function(event) {
    console.log("Disconnected")
};

gauges = document.querySelectorAll(".gauge");

gauges.forEach(gauge => {
    gauge.addEventListener("change", (elm) => {
        const msg = {
            "type": "update",
            "payload": { "id": elm.target.id, "message": elm.target.value }
        }
        socket.send(JSON.stringify(msg));
    });
});

journal = document.getElementById("journal");
journal.addEventListener("change", (elm) => {
    const msg = {
            "type": "update",
            "payload": { "id": elm.target.id, "message": elm.target.value }
        }
    console.log(msg)
    socket.send(JSON.stringify(msg));
});