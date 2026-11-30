// console.log(document.getElementById("date"));
// console.log(document.querySelector("div.date"));
// console.log(document.querySelectorAll("div.date")); // NodeList 반환
// console.log(document.getElementsByTagName("div")); // HTMLCollection 반환


// const dateElement = document.getElementById("date");
// dateElement.className = "change";
// console.log(dateElement); 


// const dateElement = document.querySelector("div.date");
// dateElement.id = "change";
// console.log(dateElement);


// const dateElement = document.getElementById("date");
// dateElement.classList.add("change");
// dateElement.classList.remove("date");
// console.log(dateElement);


const clockElement = document.getElementById("clock");
clockElement.textContent = "12:00";
const dateElement = document.querySelector("div.date");
dateElement.textContent = "03.29.수요일";