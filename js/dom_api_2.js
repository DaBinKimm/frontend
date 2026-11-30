// const seasonElement = document.createElement("div");
// seasonElement.classList.add("season");
// // seasonElement.textContent = "spring";

// // appendChild : 요소의 마지막에 추가
// const seasonText = document.createTextNode("spring");
// const todayInfoElement = document.querySelector("div.today-info");
// todayInfoElement.appendChild(seasonElement);
// seasonElement.appendChild(seasonText);

// console.log(document.getElementsByTagName("div"));


// -------------------- 버튼 생성  --------------------
const buttonElement = document.createElement("div");
buttonElement.classList.add("button");
buttonElement.textContent = "버튼";

const todayInfoElement = document.querySelector("div.today-info");
todayInfoElement.appendChild(buttonElement);

buttonElement.addEventListener("click", () => {
  window.alert("클릭");
});

buttonElement.style.backgroundColor = "gray";
buttonElement.style.color = "white";
buttonElement.style.width = "50px"
buttonElement.style.textAlign = "center";
buttonElement.style.cursor = "pointer";

console.log(document.getElementsByTagName("div"));