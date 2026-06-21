function calculate(){

let last = document.getElementById("lastDate").value;
let cycle = parseInt(document.getElementById("cycle").value);

if(!last){
alert("Please select date");
return;
}

let lastDate = new Date(last);

// NEXT PERIOD
let next = new Date(lastDate);
next.setDate(lastDate.getDate() + cycle);

// OVULATION (cycle - 14 rule)
let ovulation = new Date(lastDate);
ovulation.setDate(lastDate.getDate() + (cycle - 14));

// FERTILE WINDOW
let fertileStart = new Date(ovulation);
fertileStart.setDate(ovulation.getDate() - 5);

let fertileEnd = new Date(ovulation);
fertileEnd.setDate(ovulation.getDate() + 1);

// CURRENT CYCLE DAY
let today = new Date();
let cycleDay = Math.floor((today - lastDate) / (1000*60*60*24)) + 1;

// RESULT UI
let resultHTML = `
<h3>📅 Next Period: ${next.toDateString()}</h3>
<h3>🧬 Ovulation: ${ovulation.toDateString()}</h3>
<h3>❤️ Fertile Window: ${fertileStart.toDateString()} - ${fertileEnd.toDateString()}</h3>
<h3>📊 Cycle Day Today: Day ${cycleDay}</h3>
`;

document.getElementById("result").innerHTML = resultHTML;

// SAVE MULTIPLE RECORDS
let history = JSON.parse(localStorage.getItem("history")) || [];

history.push({
last,
cycle,
next: next.toDateString(),
ovulation: ovulation.toDateString()
});

localStorage.setItem("history", JSON.stringify(history));
}

function clearData(){
localStorage.removeItem("history");
document.getElementById("result").innerHTML = "";
alert("Data cleared");
}