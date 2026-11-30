(function() {
  const API_URL = "https://random-quote.hyobb.com/"; // 명언 API 주소
  const quoteElement = document.getElementById('quote'); // 명언 요소
  const quoteItem = localStorage.getItem('quote'); // 명언 아이템 

  const nowDate = new Date(); // 현재 날짜
  const month = nowDate.getMonth() + 1; // 현재 월
  const date = nowDate.getDate(); // 현재 날짜

  const setQuote = (result) => { // 명언 설정
    let quote = {createDate : `${month}-${date}`, quoteData : result}; // 오늘 날짜와 명언 데이터를 객체로 저장
    localStorage.setItem('quote', JSON.stringify(quote)); // 객체를 문자열로 변환하여 로컬 스토리지에 저장

    quoteElement.textContent = result; // 명언 요소에 명언 설정
  }

  const getQuote = async () => { // 명언 가져오기
    try {
      const data = await fetch(API_URL).then((res) => {
        return res.json();
      }); 
      console.log(data);
      const result = data[1].respond;

      setQuote(result);
    } catch (error) {   
      setQuote('해야 할 것을 하라. 모든 것은 타인의 행복을 위해서, 동시에 특히 나의 행복을 위해서이다. - 톨스토이') // 예외 처리 시 명언 설정
    }

    // try { // 위와 동일한 코드, 예외 처리 추가
    //   const res = await fetch(API_URL);
    //   const data = await res.json();
    //   console.log(data);
    // } catch (error) {
    //   console.log(`error: ${error}`);
    // }
  }

  if (quoteItem) {
    let {createDate, quoteData} = JSON.parse(quoteItem);

    if (createDate === `${month}-${date}`) {
      quoteElement.textContent = `"${quoteData}"`;
    } else {
      getQuote();
    }
  } else {
    getQuote();
  }
})();