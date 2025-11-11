role = "admin"

if (role == "admin") {
  input_fields = document.querySelectorAll("input");
  input_fields.forEach(elm => {
    elm.removeAttribute("readonly")
  });
}

function setGaugeColor(id, color) {
  const gauge = document.getElementById(id);
  gauge.style.background = color;
}

function setGaugeValue(id, value) {
  const gauge = document.getElementById(id);
  gauge.value = value;
}

function setJournal(id, text) {
    const journal = document.getElementById(id);
    journal.textContent = text;
}

// Set Color
setGaugeColor('pulse', 'orange');
setGaugeColor('bloodpressure', 'darkred');
setGaugeColor('oxygen', 'dodgerblue');
setGaugeColor('temperature', 'tomato');
setGaugeColor('breathing', 'powderblue');

// Set Value
setGaugeValue('pulse-text', 96)
setGaugeValue('bloodpressure-text', 124);
setGaugeValue('oxygen-text', 94);
setGaugeValue('temperature-text', 37);
setGaugeValue('breathing-text', 12);

// Set Journal
setJournal('journal', 'Some test text')





