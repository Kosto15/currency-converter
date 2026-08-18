// AJAX - Asynchronous JavaScript and XML

const amdInput = document.getElementById("amd");
const amdInput = document.getElementById("usd");

amdInput.addEventListener("input", () => {
    const request = new XMLHttpRequest();
    request.open("GET","rate.json", true, );
});
