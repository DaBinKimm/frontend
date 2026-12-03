(function () {
  const dateElement = document.getElementById('date');
  const timeElement = document.getElementById('time');

  // 시간 또는 날짜가 두자리가 아닌 경우 앞에 0을 추가
  const modifyNumber = (number) => {
    return parseInt(number) < 10 ? "0" + number : number;
  }

  // 날짜 가져오기
  const getNowDate = () => {
    const nowDate = new Date();
    const week = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

    let month = modifyNumber(nowDate.getMonth() + 1);
    let date = modifyNumber(nowDate.getDate());
    let day = nowDate.getDay();

    setNowDate(month, date, week[day]);
  }

  // 날짜 설정
  const setNowDate = (month, date, day) => {
    dateElement.textContent = `${month}월 ${date}일 ${day}`;
  }

  getNowDate(); // 

  // 시간 가져오기
  const getNowTime = () => {
    const nowDate = new Date();

    let hour = modifyNumber(nowDate.getHours());
    let minute = modifyNumber(nowDate.getMinutes());

    setNowTime(hour, minute);
  }

  // 시간 설정
  const setNowTime = (hour, minute) => {
    timeElement.textContent = `${hour}:${minute}`;
  }

  getNowTime();
  setInterval(getNowTime, 1000); //
})();