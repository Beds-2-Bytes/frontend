const socket = new WebSocket("ws://localhost:8080/");

socket.onopen = function(event) {
    console.log("Connected")
};

socket.onmessage = function(event) {
    const response = JSON.parse(event.data);
    console.log(response)
    document.getElementById(response.payload.id).value = response.payload.message;
};

socket.onclose = function(event) {
    console.log("Disconnected")
};

gauges = document.querySelectorAll("input");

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