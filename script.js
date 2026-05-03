const questions = [
  // ... (Dữ liệu 10 câu hỏi của bạn giữ nguyên)
  {
    question:
      "Đội Hoàng Sa của Việt Nam được ghi nhận rõ từ khoảng thời gian nào?",
    options: ["Thế kỷ XVII", "Thế kỷ XX", "Sau năm 1975", "Thế kỷ XXI"],
    answer: 0,
  },
  {
    question: "Quần đảo nào nằm ở khu vực bắc Biển Đông?",
    options: ["Trường Sa", "Hoàng Sa", "Phú Quốc", "Côn Đảo"],
    answer: 1,
  },
  {
    question: "Đội Hoàng Sa, Bắc Hải có nhiệm vụ chính nào trong lịch sử?",
    options: [
      "Quản lý, khai thác và thực thi chủ quyền trên biển đảo",
      "Chỉ làm du lịch biển",
      "Chỉ nghiên cứu nông nghiệp",
      "Không liên quan đến biển đảo",
    ],
    answer: 0,
  },
  {
    question: "Đặc điểm địa lý nổi bật của Trường Sa là gì?",
    options: [
      "Chỉ có một đảo lớn",
      "Gồm nhiều đảo, bãi đá và bãi ngầm",
      "Nằm trên đất liền",
      "Không có sinh vật biển",
    ],
    answer: 1,
  },
  {
    question: "Quá trình hình thành đảo san hô thường gắn với yếu tố nào?",
    options: [
      "Sinh trưởng san hô và bồi tụ trầm tích",
      "Mưa đá trên núi",
      "Đốt rừng",
      "Băng hà lục địa",
    ],
    answer: 0,
  },
  {
    question: "Hành động nào giúp bảo vệ chủ quyền trên không gian mạng?",
    options: [
      "Chia sẻ ngay khi chưa kiểm chứng",
      "Kiểm chứng nguồn tin trước khi chia sẻ",
      "Đăng bài kích động",
      "Không cần quan tâm nguồn tin",
    ],
    answer: 1,
  },
  {
    question: "Trường Sa có đặc điểm nổi bật nào?",
    options: [
      "Chỉ có một đảo lớn",
      "Gồm nhiều đảo, bãi đá, bãi ngầm",
      "Nằm trên đất liền",
      "Không có giá trị sinh thái",
    ],
    answer: 1,
  },
  {
    question: "Hoàng Sa và Trường Sa có ý nghĩa gì đối với Việt Nam?",
    options: [
      "Quan trọng về chủ quyền, kinh tế biển và an ninh quốc gia",
      "Chỉ để du lịch",
      "Không có vai trò nào",
      "Chỉ có ý nghĩa thời tiết",
    ],
    answer: 0,
  },
  {
    question: "Mục tiêu chính của website này là gì?",
    options: [
      "Chỉ để giải trí",
      "Giúp học sinh hiểu lịch sử, địa lý và ý thức bảo vệ chủ quyền",
      "Bán sản phẩm du lịch",
      "Thay sách giáo khoa",
    ],
    answer: 1,
  },
  {
    question: "Thông điệp đúng khi học về biển đảo là gì?",
    options: [
      "Hiểu đúng - Chia sẻ đúng - Hành động đúng",
      "Nghe gì chia sẻ nấy",
      "Chỉ học khi kiểm tra",
      "Không cần quan tâm chủ quyền",
    ],
    answer: 0,
  },
];

const key = "islandQuizViet";
let idx = 0,
  score = 0,
  picks = [],
  player = "",
  timeLeft = 120,
  clock = null;

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const playerName = document.getElementById("playerName");
const showName = document.getElementById("showName");
const timer = document.getElementById("timer");
const questionText = document.getElementById("questionText");
const answerBox = document.getElementById("answerBox");
const progressFill = document.getElementById("progressFill");
const resultText = document.getElementById("resultText");
const reviewBox = document.getElementById("reviewBox");
const leaderboardBody = document.getElementById("leaderboardBody");

function getBoard() {
  return JSON.parse(localStorage.getItem(key) || "[]");
}

function saveBoard(name, point) {
  const list = getBoard();
  list.push({ name, point, time: new Date().toLocaleDateString("vi-VN") });
  list.sort((a, b) => b.point - a.point);
  localStorage.setItem(key, JSON.stringify(list.slice(0, 10)));
}

function renderBoard() {
  const list = getBoard();
  leaderboardBody.innerHTML = "";
  if (!list.length) {
    leaderboardBody.innerHTML =
      "<tr><td colspan='4' style='text-align:center;'>Đang đợi những chiến binh đầu tiên ghi tên...</td></tr>";
    return;
  }
  list.forEach((item, i) => {
    let rankClass = "";
    let medal = i + 1;
    if (i === 0) {
      rankClass = "rank-1";
      medal = "🥇 1";
    } else if (i === 1) {
      rankClass = "rank-2";
      medal = "🥈 2";
    } else if (i === 2) {
      rankClass = "rank-3";
      medal = "🥉 3";
    }

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="${rankClass}">${medal}</td>
      <td style="font-weight: 600;">${item.name}</td>
      <td><span style="background: #e3f2fd; padding: 5px 12px; border-radius: 10px; color: #0077cc; font-weight: bold;">${item.point} / 10</span></td>
      <td>${item.time}</td>
    `;
    leaderboardBody.appendChild(tr);
  });
}

function showQuestion() {
  const q = questions[idx];
  questionText.textContent = `${idx + 1}. ${q.question}`;
  answerBox.innerHTML = "";
  document.getElementById("nextBtn").disabled = true;
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = opt;
    btn.onclick = () => {
      if (picks[idx] !== undefined) return;
      picks[idx] = i;
      const allBtns = answerBox.querySelectorAll("button");
      allBtns.forEach((b) => (b.disabled = true));
      if (i === q.answer) {
        score++;
        btn.classList.add("correct");
      } else {
        btn.classList.add("wrong");
        allBtns[q.answer].classList.add("correct");
      }
      document.getElementById("nextBtn").disabled = false;
    };
    answerBox.appendChild(btn);
  });
  progressFill.style.width = `${(idx / questions.length) * 100}%`;
}

function finishQuiz() {
  clearInterval(clock);
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  let cheer =
    score >= 8
      ? "Đỉnh quá! Bạn thực sự là một người con yêu biển đảo."
      : score >= 5
        ? "Làm tốt lắm! Hãy tiếp tục phát huy nhé."
        : "Không sao cả, mỗi lần chơi là một lần học mà!";
  resultText.innerHTML = `<strong>${player}</strong> thân mến,<br>Bạn đã chinh phục được <strong>${score}/${questions.length}</strong> câu hỏi.<br><br><i>${cheer}</i>`;

  reviewBox.innerHTML = "";
  questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "card";
    div.style.marginBottom = "10px";
    div.innerHTML = `<small>Câu ${i + 1}</small><br><strong>${q.question}</strong><br><small>Đáp án đúng: ${q.options[q.answer]}</small>`;
    reviewBox.appendChild(div);
  });
  saveBoard(player, score);
  renderBoard();
}

document.getElementById("startBtn").onclick = () => {
  const name = playerName.value.trim();
  if (!name) return alert("Cho mình biết tên bạn trước khi bắt đầu nhé!");
  player = name;
  idx = 0;
  score = 0;
  picks = [];
  timeLeft = 120;
  showName.textContent = player;
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
  clock = setInterval(() => {
    timeLeft--;
    timer.textContent = timeLeft;
    if (timeLeft <= 0) finishQuiz();
  }, 1000);
};

document.getElementById("nextBtn").onclick = () => {
  idx++;
  if (idx >= questions.length) finishQuiz();
  else showQuestion();
};

document.getElementById("retryBtn").onclick = () => {
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
};

renderBoard();
