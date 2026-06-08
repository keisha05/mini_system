let visitors = JSON.parse(localStorage.getItem("visitors")) || [];
let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

/* =========================
   STATS
========================= */

function updateStats() {

document.getElementById("totalVisitors").innerText = visitors.length;
document.getElementById("totalFeedback").innerText = feedbacks.length;

// average rating
let totalRating = feedbacks.reduce((sum, f) => sum + Number(f.rating), 0);
let avg = feedbacks.length ? (totalRating / feedbacks.length).toFixed(1) : 0;

document.getElementById("avgRating").innerText = avg;
}

updateStats();

/* =========================
   TABLE RENDER
========================= */

function renderTable(data) {

let table = document.getElementById("visitorTable");
table.innerHTML = "";

data.forEach(v => {

table.innerHTML += `
<tr>
<td>${v.fullname}</td>
<td>${v.email}</td>
<td>${v.purpose}</td>
<td>${new Date(v.visitDate).toLocaleDateString()}</td>
</tr>
`;

});

}

renderTable(visitors);

/* =========================
   SEARCH FILTER
========================= */

document.getElementById("searchInput").addEventListener("input", function() {

let keyword = this.value.toLowerCase();

let filtered = visitors.filter(v =>
v.fullname.toLowerCase().includes(keyword)
);

renderTable(filtered);

});

/* =========================
   CHART ANALYTICS
========================= */

function renderChart() {

let labels = [];
let counts = [];

// group by date
visitors.forEach(v => {
let date = v.visitDate;

if (!labels.includes(date)) {
labels.push(date);
counts.push(1);
} else {
let index = labels.indexOf(date);
counts[index]++;
}
});

new Chart(document.getElementById("visitorChart"), {
type: "bar",
data: {
labels: labels,
datasets: [{
label: "Visitors per Day",
data: counts,
backgroundColor: "#0d6efd"
}]
},
options: {
responsive: true
}
});

}

renderChart();