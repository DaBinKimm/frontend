// setItem : 데이터 값을 저장
// localStorage.setItem("key", "value");
// localStorage.getItem("key") : 데이터 값을 가져옴
// JSON.stringify : 객체를 문자열로 변환
// JSON.parse : 문자열을 객체로 변환

const idElement = document.getElementById("id");
const pwdElement = document.getElementById("pwd");
const loginButton = document.getElementById("loginBtn");

const useIdElement = document.getElementById("use-id");
const usePwdElement = document.getElementById("use-pwd");

const userLoginInfo = JSON.parse(localStorage.getItem("userInfo"));
console.log(userLoginInfo);

useIdElement.textContent = `id : ${userLoginInfo.id}`;
usePwdElement.textContent = `pwd : ${userLoginInfo.pwd}`;

loginButton.addEventListener("click", () => {
  let userInfo = {id: idElement.value, pwd: pwdElement.value};
  localStorage.setItem("userInfo", JSON.stringify(userInfo));

  useIdElement.textContent = `id : ${userInfo.id}`;
  usePwdElement.textContent = `pwd : ${userInfo.pwd}`;
});