let result = "";
fetch("./frontEndData.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    appendData(data);
  })
  .catch(function (err) {
    console.log("error: " + err);
  });
function appendData(data) {
  data.forEach(({ name, image, hyperlink, about, language } = rows) => {
    result += `
        <div class="card">
        <img class="card-image" src="${image}" alt="Product image for the ${name} VSCode extension."/>
        <h1 class="card-name">${name}</h1>
        <p class="card-about">${about}</p>
        <a class="card-link" href="${hyperlink}"><button class="btn">Read More</button></a>
        </div>
        `;
  });
  document.querySelector(".container").innerHTML = result;
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("/serviceworker.js")
      .then((res) => console.log("service worker registered"))
      .catch((err) => console.log("service worker not registered", err));
  });
}
// SEARCH FUNCTIONALITY
document.getElementById("searchInput").addEventListener("input", function () {
  let search = this.value.toLowerCase();
  let cards = document.querySelectorAll(".card");
  cards.forEach(function (card) {
    let name = card.querySelector(".card-name").textContent.toLowerCase();
    if (name.includes(search)) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
});
