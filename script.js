// 注目作品のデータ
const highlightedWork = {
  title: "簡易電卓",
  description: "高校卒業時に制作した２桁同士の加算のみが可能な計算機、演算部分にはAruduino nano everyを用いている。",
  image: "img/計算機.jpg"
};

// 注目作品を表示する関数
function displayHighlightedWork() {
  const container = document.querySelector("#highlight-work");
  const card = document.createElement("div");
  card.className = "work-card";
  card.innerHTML = `
    <img src="${highlightedWork.image}" alt="${highlightedWork.title}" style="width:100%; height:auto;" />
    <h3>${highlightedWork.title}</h3>
    <p>${highlightedWork.description}</p>
  `;
  container.appendChild(card);
}

// ページ読み込み時に初期化
document.addEventListener("DOMContentLoaded", () => {
  displayHighlightedWork();
  setupDarkModeToggle();
});

// 作品データの配列
const works = [
  {
    title: "簡易計算機",
    description: "",
    image: "img/計算機.jpg"
  },

];

// 作品一覧を表示する関数
function displayWorks() {
  const container = document.querySelector("#works-container");
  works.forEach(work => {
    const card = document.createElement("div");
    card.className = "work-card";
    card.innerHTML = `
      <img src="${work.image}" alt="${work.title}" style="width:100%; height:auto;" />
      <h3>${work.title}</h3>
      <p>${work.description}</p>
    `;
    container.appendChild(card);
  });
}

// ページ読み込み時に初期化
document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector("#works-container")) {
    displayWorks();
  }
});

function sendMessage() {
  const input = document.getElementById("messageInput").value;
  const output = document.getElementById("output");

  if (input.trim() === "") {
    output.innerHTML = "<p style='color:red;'>文章を入力してください。</p>";
  } else {
    output.innerHTML = "<strong>送信された文章:</strong><p>" + input + "</p>";
    alert("メッセージが送信されました！");
    location.reload(); // ページをリロードしてリセット

  }
}
