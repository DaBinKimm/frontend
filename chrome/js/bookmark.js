(function () {
  const newBookmarkForm = document.getElementById('bookmarkItemInputForm');
  const bookmarkItemList = document.getElementById('bookmarkList');

  let bookmarkList = []; // 북마크 목록

  // 북마크 목록 가져오기
  if (localStorage.getItem('bookmarkList')) { // 북마크 목록이 있으면 가져오기
    bookmarkList = JSON.parse(localStorage.getItem('bookmarkList')); // 한번 추가한 북마크는 재접속 시 데이터가 유지되도록 저장
  } else { // 북마크 목록이 없으면 빈 배열로 저장
    localStorage.setItem('bookmarkList', JSON.stringify(bookmarkList)); // 한번도 추가한 북마크가 없으면 빈 배열로 저장
  }

  // 북마크 추가
  const addBookmark = () => {
    let bookmarkList = [];

    if (localStorage.getItem('bookmarkList')) {
      bookmarkList = JSON.parse(localStorage.getItem('bookmarkList'));
    }

    let name = document.getElementById('newBookmarkNameInput').value;
    let url = document.getElementById('newBookmarkUrlInput').value;
    let createAt = Date.now();

    bookmarkList.push({ // 북마크 객체 추가
      name: name,
      url: url,
      createAt: createAt
    });
    localStorage.setItem('bookmarkList', JSON.stringify(bookmarkList)); // 객체를 JSON문자열로 변환하여 로컬 스토리지에 저장
    document.getElementById('newBookmarkNameInput').value = '';
    document.getElementById('newBookmarkUrlInput').value = '';

    newBookmarkToggle();
    setBookmarkItem({
      name: name,
      url: url,
      createAt: createAt
    });
  }


  // 북마크 추가 버튼 클릭 시 추가 폼 표시
  let isAddBtnClick = false; // 초기화
  newBookmarkForm.style.display = "none";

  const newBookmarkToggle = () => {
    isAddBtnClick = !isAddBtnClick;
    isAddBtnClick ? (newBookmarkForm.style.display = "flex") : (newBookmarkForm.style.display = "none");
  };

  // 북마크 삭제
  const deleteBookmarkItem = (id) => {
    const isDelete = window.confirm('북마크를 삭제하시겠습니까?');

    if (isDelete) {
      let bookmarkList = JSON.parse(localStorage.getItem('bookmarkList'));
      let nowBookmarkList = bookmarkList.filter((elm) => {
        return elm.createAt !== id;
      });
      localStorage.setItem('bookmarkList', JSON.stringify(nowBookmarkList));
      document.getElementById(`bookmarkItem${id}`).remove();
    }
  }

  // 북마크 아이템 설정
  const setBookmarkItem = (item) => {
    // 북마크 아이템
    const bookmarkitem = document.createElement('div');
    bookmarkitem.classList.add('bookmark-item');
    bookmarkitem.id = `bookmarkItem${item.createAt}`;

    // 북마크 정보
    const bookmarkInfo = document.createElement('div');
    bookmarkInfo.classList.add('bookmark-info');

    // 북마크 주소
    const bookmarkUrl = document.createElement('a');
    bookmarkUrl.classList.add('bookmark-url');
    bookmarkUrl.href = item.url;

    // 북마크 아이콘
    const urlIcon = document.createElement('div');
    urlIcon.classList.add('url-icon');

    // 북마크 아이콘 이미지
    const urlIconImg = document.createElement('img');
    urlIconImg.src = `https://www.google.com/s2/favicons?domain_url=${item.url}`;
    urlIconImg.onerror = () => {
      urlIconImg.src = 'https://www.google.com/s2/favicons?domain_url=https://www.google.com';
    }

    // 북마크 이름
    const nameElement = document.createElement('div');
    nameElement.classList.add('name');
    nameElement.textContent = item.name;

    // 북마크 삭제 버튼
    const bookmarkDelBtn = document.createElement('button');
    bookmarkDelBtn.textContent = '삭제';
    bookmarkDelBtn.classList.add('del-btn');
    bookmarkDelBtn.addEventListener('click', () => {
      deleteBookmarkItem(item.createAt);
    });


    // 북마크 아이템 추가
    bookmarkitem.appendChild(bookmarkInfo);
    bookmarkitem.appendChild(bookmarkDelBtn);

    // 북마크 주소 추가
    bookmarkInfo.appendChild(bookmarkUrl);

    // 북마크 아이콘 추가
    bookmarkUrl.appendChild(urlIcon);
    bookmarkUrl.appendChild(nameElement);

    // 북마크 아이콘 이미지 추가
    urlIcon.appendChild(urlIconImg);

    // 북마크 아이템 추가
    bookmarkItemList.appendChild(bookmarkitem);
  }

  // 북마크 목록 설정
  const setBookmarkList = () => {
    bookmarkList.forEach((item) => {
      setBookmarkItem(item);
    })
  }

  document.getElementById('bookmarkItemAddBtn').addEventListener('click', newBookmarkToggle);
  document.getElementById('addBtn').addEventListener('click', addBookmark);
  document.getElementById('cancelBtn').addEventListener('click', newBookmarkToggle);
  setBookmarkList();
})();