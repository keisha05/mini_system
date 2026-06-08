const form = document.getElementById("visitorForm");

form.addEventListener("submit", async (e) => {
e.preventDefault();

const data = new FormData(form);

const visitor = {
id: Date.now(),
fullname: data.get("fullname"),
contact: data.get("contact"),
email: data.get("email"),
address: data.get("address"),
visitDate: data.get("visitDate"),
purpose: data.get("purpose"),
timestamp: new Date().toISOString()
};

// simulate async request
await fakeRequest();

// save to localStorage
let visitors = JSON.parse(localStorage.getItem("visitors")) || [];
visitors.push(visitor);
localStorage.setItem("visitors", JSON.stringify(visitors));

// UI feedback
document.getElementById("successMessage").classList.remove("d-none");

form.reset();
});

function fakeRequest() {
return new Promise((resolve) => {
setTimeout(() => {
resolve();
}, 1200); // simulate network delay
});
}