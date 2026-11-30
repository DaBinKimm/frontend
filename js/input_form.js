// input="text"
const inputElement = document.getElementById("input");
inputElement.addEventListener("mouseover", () => {
  console.log(inputElement.value);
})


// select
const selectElement = document.getElementById("color");
const resultElement = document.getElementById("result");
selectElement.addEventListener("change", () => {
  // console.log(selectElement.value);
  resultElement.textContent = selectElement.value;
})