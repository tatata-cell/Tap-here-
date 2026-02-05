const charNameInput = document.getElementById("charNameInput");
const charImageInput = document.getElementById("charImageInput");
const saveCharBtn = document.getElementById("saveCharBtn");

const charImage = document.getElementById("charImage");
const charName = document.getElementById("charName");

const todoInput = document.getElementById("todoInput");
const addTodoBtn = document.getElementById("addTodoBtn");
const todoList = document.getElementById("todoList");

const popup = document.getElementById("popup");
const popupImg = document.getElementById("popupImg");
const popupText = document.getElementById("popupText");

// 褒め言葉（順番通り）
const praiseMessages = [
  "えらいね！",
  "すごい！！",
  "お疲れ様！水分補給も忘れずにね！",
  "努力の天才だ"
];

// 最初だけ特別メッセージ
const firstMessage = "今日も使ってくれてありがと！がんばれ！";

// localStorageからキャラ情報読み込み
function loadCharacter() {
  const savedName = localStorage.getItem("charName");
  const savedImg = localStorage.getItem("charImage");

  if (savedName) {
    charName.textContent = savedName;
    charNameInput.value = savedName;
  }

  if (savedImg) {
    charImage.src = savedImg;
  } else {
    charImage.src = "https://via.placeholder.com/100";
  }
}

// キャラ情報保存
saveCharBtn.addEventListener("click", () => {
  const name = charNameInput.value.trim();
  if (name) {
    localStorage.setItem("charName", name);
    charName.textContent = name;
  }

  alert("キャラ設定を保存したよ！");
});

// 画像アップロード処理
charImageInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    charImage.src = reader.result;
    localStorage.setItem("charImage", reader.result);
  };
  reader.readAsDataURL(file);
});

// ToDo追加
addTodoBtn.addEventListener("click", () => {
  const task = todoInput.value.trim();
  if (!task) return;

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = task;

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "完了";

  doneBtn.addEventListener("click", () => {
    li.classList.toggle("done");
    showPraisePopup();
  });

  li.appendChild(span);
  li.appendChild(doneBtn);
  todoList.appendChild(li);

  todoInput.value = "";
});

// 褒めポップアップ表示
function showPraisePopup() {
  const savedName = localStorage.getItem("charName") || "キャラ";
  const savedImg = localStorage.getItem("charImage") || "https://via.placeholder.com/100";

  // 初回だけ特別メッセージ
  const hasShownFirst = localStorage.getItem("hasShownFirstMessage");

  let message;

  if (!hasShownFirst) {
    message = firstMessage;
    localStorage.setItem("hasShownFirstMessage", "true");
  } else {
    message = praiseMessages[Math.floor(Math.random() * praiseMessages.length)];
  }

  popupImg.src = savedImg;
  popupText.textContent = `${savedName}：${message}`;

  popup.classList.remove("hidden");

  setTimeout(() => {
    popup.classList.add("hidden");
  }, 2500);
}

// 起動時
loadCharacter();