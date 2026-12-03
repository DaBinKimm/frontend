(function () {
  const todayDate = document.getElementById('todayDate');
  const todayTime = document.getElementById('todayTime');
  
  // 숫자가 한자리인 경우 앞에 0을 추가
  const modifyNumber = (number) => {
    return parseInt(number) < 10 ? "0" + number : number; 
  }
  
  
  // 오늘 날짜 가져오기
  const getTodayDate = () => {
    const nowDate = new Date();
    const year = nowDate.getFullYear(); // 년
    const month = modifyNumber(nowDate.getMonth() + 1); // 월
    const date = modifyNumber(nowDate.getDate()); // 일 
    const day = nowDate.getDay(); // 요일
    const week = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  
    setTodayDate(year, month, date, week[day]);
  }
  
  // 오늘 날짜 설정
  const setTodayDate = (year, month, date, day) => {
    todayDate.textContent = `${year}년 ${month}월 ${date}일 ${day}`;
  }
  
  getTodayDate();
  setInterval(getTodayDate, 1000);
  
  
  // 오늘 시간 가져오기
  const getTodayTime = () => {
    const nowDate = new Date();
    const hour = modifyNumber(nowDate.getHours()); // 시
    const minute = modifyNumber(nowDate.getMinutes()); // 분
  
    setTodayTime(hour, minute, );
  }
  
  // 오늘 시간 설정
  const setTodayTime = (hour, minute, ) => {
    todayTime.textContent = `${hour}:${minute}`;
  }
  
  getTodayTime();
  setInterval(getTodayTime, 1000);
})();