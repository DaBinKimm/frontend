(function () {
  const searchInput = document.getElementById('searchInput');

  // 검색어 입력 시 검색 결과 출력
  const showSearchResult = () => {
    let searchWord = searchInput.value;
    window.location.href = `https://www.google.com/search?q=${searchWord}`
    searchWord = "";
  }

  // 엔터키 입력 시 검색 결과 출력
  const enterKey = (event) => {
    if (event.code === 'Enter') {
      showSearchResult();
    }
  }

  searchInput.addEventListener('keypress', (event) => {
    enterKey(event);
  });
})();