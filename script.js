const bulb = document.querySelector(".bulb");
const lamp = document.querySelector(".lamp");

lamp.addEventListener("click", () => {
    document.body.classList.toggle("active");
});