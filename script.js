// AJAX - Asynchronous JavaScript and XML

const amdInput = document.getElementById("amd");
const usdInput = document.getElementById("usd");

amdInput.addEventListener("input", () => {
    const request = new XMLHttpRequest();
    request.open("GET","rate.json");
    request.setRequestHeader("Content-type", "aplication/json");
    request.send();

    request.addEventListener("readystatechange", () => {
        if (request.readyState === 4 && request.status === 200) {
            const data = JSON.parse(request.response);
            usdInput.value = (amdInput.value / data.usd).toFixed(2);
        }
    });
});
