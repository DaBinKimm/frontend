(function () {
  // const quoteApiUrl = "https://random-quote.hyobb.com/"; // 명언 API 주소
  // const quoteText = document.getElementById('quoteText'); // 명언 텍스트
  // const quoteItem = localStorage.getItem('quoteText'); // 명언 아이템 (JSON 문자열)

  // const nowDate = new Date();
  // const month = nowDate.getMonth() + 1;
  // const date = nowDate.getDate();

  // // 명언 설정
  // const setQuote = (result) => {
  //   let quote = {createDate: `${month}-${date}`, quoteData: result}; // 오늘 날짜와 명언 데이터를 객체로 저장
  //   localStorage.setItem('quoteText', JSON.stringify(quote)); // JSON 문자열로 변환하여 로컬 스토리지에 저장

  //   quoteText.textContent = result; // 명언 텍스트에 명언 설정
  // }

  // // 명언 가져오기
  // const getQuote = async () => {
  //   try {
  //     const data = await fetch(quoteApiUrl).then((res) => {
  //       return res.json();
  //     });

  //     const result = data[1].respond;

  //     setQuote(result);
  //   } catch (error) {
  //     setQuote("에러");
  //   }
  // }

  // if (quoteItem) {
  //   let {createDate, quoteData} = JSON.parse(quoteItem);

  //   if (createDate === `${month}-${date}`) {
  //     quoteText.textContent = `${quoteData}`;
  //   } else {
  //     getQuote();
  //   }
  // } else {
  //   getQuote();
  // }


  const API_URL = "https://random-quote.hyobb.com/"; // 명언 API 주소
  const quoteElement = document.getElementById('quoteText'); // 명언 요소
  const quoteItem = localStorage.getItem('quoteLocal'); // 명언 아이템

  const nowDate = new Date(); // 현재 날짜
  const month = nowDate.getMonth() + 1; // 현재 월
  const date = nowDate.getDate(); // 현재 날짜


  const setQuote = (result) => {
    let quote = {
      createDate: `${month}-${date}`,
      quoteData: result // 오늘 날짜와 명언 데이터를 객체로 저장
    };

    localStorage.setItem('quoteLocal', JSON.stringify(quote)); // 객체를 문자열로 변환하여 로컬 스토리지에 저장

    quoteElement.textContent = `"${result}"`; // 화면에 명언 문구 출력
  }

  const getQuote = async () => {
    try {
      const res = await fetch(API_URL); // API 요청
      const data = await res.json(); // JSON 문자열로 변환

      const result = data[1].respond; // 명언 문구 추출

      setQuote(result);
    } catch (error) {
      setQuote("에러");
    }
  };

  if (quoteItem) {
    let {
      createDate,
      quoteData
    } = JSON.parse(quoteItem); // json 문자열을 객체로 변환

    if (createDate === `${month}-${date}`) {
      quoteElement.textContent = `"${quoteData}"`;
    } else {
      getQuote();
    }
  } else {
    getQuote();
  }
})();