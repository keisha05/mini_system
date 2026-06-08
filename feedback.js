const stars = document.querySelectorAll(".star");
const ratingInput = document.getElementById("rating");
const form = document.getElementById("feedbackForm");

let selectedRating = 0;

// star rating UI
stars.forEach(star => {
star.addEventListener("click", () => {
selectedRating = star.getAttribute("data-value");
ratingInput.value = selectedRating;

updateStars(selectedRating);
});
});

function updateStars(value) {
stars.forEach(star => {
star.classList.remove("active");
if (star.getAttribute("data-value") <= value) {
star.classList.add("active");
}
});
}

// submit feedback
form.addEventListener("submit", async (e) => {
e.preventDefault();

const data = new FormData(form);

const feedback = {
id: Date.now(),
rating: data.get("rating"),
comment: data.get("comment"),
date: new Date().toISOString()
};

await fakeRequest();

// save to localStorage
let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
feedbacks.push(feedback);

localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

alert("Thank you for your feedback!");

form.reset();
updateStars(0);
});

function fakeRequest() {
return new Promise(resolve => setTimeout(resolve, 1000));
}