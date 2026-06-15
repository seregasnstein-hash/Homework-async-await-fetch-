const cards = document.querySelector(".cards");

function renderCards(arr) {
  arr.forEach((element) => {
    let divCard = document.createElement("div");
    divCard.classList.add("cards__item");
    cards.append(divCard);

    let pName = document.createElement("p");
    pName.classList.add("name");
    pName.textContent = element.name;

    let pUsername = document.createElement("p");
    pUsername.classList.add("username");
    pUsername.classList.add("text__light");
    pUsername.textContent = element.username;

    let pPhone = document.createElement("p");
    pPhone.classList.add("phone");
    pPhone.textContent = `Tel : ${element.phone.slice(0, 13)}`;

    let pEmail = document.createElement("p");
    pEmail.classList.add("email");
    pEmail.textContent = `Email: ${element.email}`;

    let h3Title = document.createElement("h3");
    h3Title.classList.add("cards__title");
    h3Title.textContent = "Company Details";

    let pWebsite = document.createElement("p");
    pWebsite.classList.add("website");
    pWebsite.textContent = `www.${element.website}`;

    let pCompanyName = document.createElement("p");
    pCompanyName.classList.add("company__name");
    pCompanyName.classList.add("text__light");
    pCompanyName.textContent = element.company.name;

    let pLocation = document.createElement("p");
    pLocation.classList.add("location");
    pLocation.innerText = "Location: ";

    let spanLocation = document.createElement("span");
    spanLocation.classList.add("text__light");
    spanLocation.textContent = element.address.city;

    pLocation.append(spanLocation);

    divCard.append(
      pName,
      pUsername,
      pPhone,
      pEmail,
      h3Title,
      pWebsite,
      pCompanyName,
      pLocation,
    );
  });
}

async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const result = await response.json();
    console.log(result);
    renderCards(result);
  } catch (err) {
    console.log(err);
  }
}

getUsers();
