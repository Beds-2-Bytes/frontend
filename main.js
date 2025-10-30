function setGaugeColor(id, color) {
  const gauge = document.getElementById(id);
  gauge.style.background = color;
}

function setGaugeValue(id, value) {
  const gauge = document.getElementById(id);
  const valueElement = gauge.querySelector('.gauge-cover h2');
  valueElement.textContent = value;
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
setGaugeValue('pulse', 96)
setGaugeValue('bloodpressure', 124);
setGaugeValue('oxygen', 94);
setGaugeValue('temperature', 37);
setGaugeValue('breathing', 12);

// Set Journal
setJournal('journal', 'Some test text')