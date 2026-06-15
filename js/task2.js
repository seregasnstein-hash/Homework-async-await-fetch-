const btnAuth = document.querySelector(".btnAuth");
const page = document.querySelector(".page");

btnAuth.addEventListener("click", () => {
  const userLogin = prompt("Введите логин");
  if (userLogin === "Себастьян") {
    localStorage.setItem("auth", JSON.stringify(true));
    getPhoto();
  } else {
    localStorage.setItem("auth", JSON.stringify(false));
  }
});

function rendering(arr) {
  arr.forEach((element, index) => {
    let img = document.createElement("img");
    if (isAuth()) {
      img.src = element.url;
    } else {
      img.src = element.thumbnailUrl;
    }
    img.classList.add("image__view");
    page.append(img);
  });
}

function isAuth() {
  return JSON.parse(localStorage.getItem("auth"));
}

async function getPhoto(params) {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/photos");
    const result = await response.json();
    let arrPhoto = result.slice(0, 10);
    page.innerHTML = "";
    rendering(arrPhoto);
  } catch (err) {
    console.log(err);
  }
}
getPhoto();
