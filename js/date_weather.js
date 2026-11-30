// yyyy-mm-dd
const week = ["일", "월", "화", "수", "목", "금", "토"];

let nowDate = new Date();
let year = nowDate.getFullYear(); // 년도 표시
let month = nowDate.getMonth() + 1; // 0-11월로 표시
let date = nowDate.getDate(); // 1-31일로 표시
let day = nowDate.getDay(); // 0-6요일로 표시
let hour = nowDate.getHours(); // 0-23시간로 표시(24시간 표시)
let minute = nowDate.getMinutes(); // 0-59분로 표시

console.log(`${year}년 ${month}월 ${date}일 ${week[day]}요일 ${hour}시 ${minute}분`);



