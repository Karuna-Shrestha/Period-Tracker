let history = JSON.parse(localStorage.getItem("history")) || [];

let div = document.getElementById("history");

if(history.length === 0){
div.innerHTML = "<p>No data found</p>";
}

history.reverse().forEach((item, index) => {

div.innerHTML += `
<div class="card">
<h3>Cycle ${index + 1}</h3>
<p>Last: ${item.last}</p>
<p>Cycle: ${item.cycle} days</p>
<p>Next: ${item.next}</p>
<p>Ovulation: ${item.ovulation}</p>
<hr>
</div>
`;

});