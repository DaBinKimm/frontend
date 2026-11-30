(function () {
  const bookmarkBar = document.getElementById('bookmarkBar');
  const bookmarkOpen = document.getElementById('bookmarkOpen');
  const bookmarkClose = document.getElementById('bookmarkClose');

  const isBookmarBarOpen = localStorage.getItem('isBookmarBarOpen');

  if (isBookmarBarOpen === "close") {
    bookmarkBar.style.display = "none";
    bookmarkOpen.style.display = "none";
    bookmarkClose.style.display = "flex";

  } else {
    bookmarkBar.style.display = "block";
    bookmarkOpen.style.display = "flex";
    bookmarkClose.style.display = "none";
  }

  const bookmarkToggle = () => {
    const isBookmarBarOpen = localStorage.getItem('isBookmarBarOpen');

    if (isBookmarBarOpen === "close") {
      localStorage.setItem("isBookmarBarOpen", "open");
      bookmarkBar.style.display = "block";
      bookmarkOpen.style.display = "flex";
      bookmarkClose.style.display = "none";
      return;
    }

    localStorage.setItem("isBookmarBarOpen", "close");
    bookmarkBar.style.display = "none";
    bookmarkOpen.style.display = "none";
    bookmarkClose.style.display = "flex";

  }

  document.getElementById('bookmarkOpenBtn').addEventListener('click', bookmarkToggle);
  document.getElementById('bookmarkCloseBtn').addEventListener('click', bookmarkToggle);
})();