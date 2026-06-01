const tasks = {
  choice: {
    title: "Сколько способов имеется в системе КИС ЕМИАС (планшет) для просмотра информации о пациенте?",
    hint: "Выберите один правильный ответ. Вопрос проверяет количество способов и знание общего алгоритма действий.",
    correctId: "twoWays",
    options: [
      {
        id: "qrOnly",
        text: "Один способ: только сканирование QR-кода на браслете пациента."
      },
      {
        id: "twoWays",
        text: "Два способа: поиск пациента через «Списки» - «Пациенты» и поиск по фамилии в поисковой строке."
      },
      {
        id: "threeWays",
        text: "Три способа: по фамилии, по номеру палаты и через журнал назначений."
      },
      {
        id: "fourWays",
        text: "Четыре способа: по QR-коду, телефону, адресу и номеру полиса."
      }
    ],
    hintText: "В эталоне первым делом названо количество способов, а затем перечислены два пути поиска пациента.",
    success: "Верно. В системе описаны два способа просмотра информации о пациенте.",
    fail: "Пока не совсем. Правильный ответ: два способа, через раздел «Списки» - «Пациенты» и через поисковую строку."
  },
  gaps: {
    title: "Заполните пропуски в эталонном ответе.",
    hint: "Выберите подходящие слова прямо внутри предложения.",
    hintText: "Обратите внимание на ключевые термины: раздел, вкладка, страница и действие рядом с пациентом.",
    success: "Отлично. Ключевые слова эталона восстановлены правильно.",
    fail: "Есть ошибка в пропусках. Сверьте порядок: «Списки», «Пациенты», «История болезни», «Данные пациента», «QR-код».",
    blanks: [
      {
        id: "b1",
        answer: "Списки",
        options: ["Назначения", "Списки", "Журнал", "Палаты"]
      },
      {
        id: "b2",
        answer: "Пациенты",
        options: ["Пациенты", "Отделения", "Врачи", "Карты"]
      },
      {
        id: "b3",
        answer: "История болезни",
        options: ["Данные пациента", "История болезни", "Лист назначений", "Эпикриз"]
      },
      {
        id: "b4",
        answer: "Данные пациента",
        options: ["Данные пациента", "Осмотры", "Палатный лист", "Диагнозы"]
      },
      {
        id: "b5",
        answer: "QR-код",
        options: ["штрих-код", "QR-код", "номер полиса", "номер палаты"]
      }
    ]
  },
  scenario: {
    title: "Соберите правильный алгоритм действий для демонстрации на экзамене.",
    hint: "Поставьте шаги в верном порядке. Этот режим тренирует устный ответ и последовательность действий.",
    hintText: "Начните с количества способов, затем назовите оба маршрута, после этого добавьте действие с браслетом.",
    success: "Готово. Такой порядок удобно проговорить и показать на планшете.",
    fail: "Порядок пока нарушен. Сначала назовите два способа, затем покажите оба маршрута, потом сканирование QR-кода.",
    steps: [
      {
        order: 1,
        text: "Сообщить, что информацию о пациенте можно просмотреть двумя способами."
      },
      {
        order: 2,
        text: "Открыть «Списки» - «Пациенты» и воспользоваться поиском по фамилии."
      },
      {
        order: 3,
        text: "В поисковой строке набрать фамилию пациента и нажать на область с ФИО."
      },
      {
        order: 4,
        text: "Перейти на страницу «История болезни», затем при необходимости во вкладку «Данные пациента»."
      },
      {
        order: 5,
        text: "Находясь рядом с пациентом, отсканировать QR-код на браслете."
      }
    ]
  }
};

const state = {
  mode: "choice",
  selectedChoice: null,
  choiceOptions: [],
  completed: {
    choice: false,
    gaps: false,
    scenario: false
  },
  score: {
    choice: false,
    gaps: false,
    scenario: false
  }
};

const els = {
  tabs: [...document.querySelectorAll(".mode-tab")],
  title: document.getElementById("questionTitle"),
  hint: document.getElementById("questionHint"),
  taskArea: document.getElementById("taskArea"),
  feedback: document.getElementById("feedback"),
  checkBtn: document.getElementById("checkBtn"),
  hintBtn: document.getElementById("hintBtn"),
  answerBtn: document.getElementById("answerBtn"),
  resetBtn: document.getElementById("resetBtn"),
  referencePanel: document.querySelector(".reference-panel"),
  referenceToggle: document.getElementById("referenceToggle"),
  referenceToggleText: document.getElementById("referenceToggleText"),
  referenceBody: document.getElementById("referenceBody"),
  progressText: document.getElementById("progressText"),
  doneText: document.getElementById("doneText"),
  scoreText: document.getElementById("scoreText")
};

function render() {
  const task = tasks[state.mode];
  els.title.textContent = task.title;
  els.hint.textContent = task.hint;
  els.feedback.className = "feedback hidden";
  els.feedback.textContent = "";

  els.tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.mode === state.mode);
  });

  if (state.mode === "choice") renderChoice(task);
  if (state.mode === "gaps") renderGaps(task);
  if (state.mode === "scenario") renderScenario(task);

  updateSummary();
}

function renderChoice(task) {
  const list = document.createElement("div");
  list.className = "option-list";

  if (state.choiceOptions.length === 0) {
    state.choiceOptions = shuffle(task.options);
  }

  state.choiceOptions.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.type = "button";
    button.dataset.id = option.id;
    if (state.selectedChoice === option.id) button.classList.add("selected");
    button.innerHTML = `<span class="option-marker">${index + 1}</span><span>${option.text}</span>`;
    button.addEventListener("click", () => {
      state.selectedChoice = option.id;
      [...list.children].forEach((item) => item.classList.remove("selected", "correct", "wrong"));
      button.classList.add("selected");
      hideFeedback();
    });
    list.appendChild(button);
  });

  els.taskArea.replaceChildren(list);
}

function renderGaps(task) {
  const wrapper = document.createElement("div");
  const paragraph = document.createElement("div");
  paragraph.className = "gap-text";
  paragraph.innerHTML = `
    Просмотреть информацию о пациенте возможно двумя способами:
    воспользоваться поиском пациента по фамилии в разделе ${gapSelect(task.blanks[0])} - ${gapSelect(task.blanks[1])}.
    В поисковой строке набрать фамилию пациента, далее нажать на область с ФИО пациента, откроется страница ${gapSelect(task.blanks[2])}.
    Со страницы «История болезни» можно перейти во вкладку ${gapSelect(task.blanks[3])}.
    Далее необходимо отсканировать на браслете ${gapSelect(task.blanks[4])} при нахождении рядом с пациентом.
  `;

  const bank = document.createElement("div");
  bank.className = "word-bank";
  ["Списки", "Пациенты", "История болезни", "Данные пациента", "QR-код"].forEach((word) => {
    const item = document.createElement("span");
    item.textContent = word;
    bank.appendChild(item);
  });

  wrapper.append(paragraph, bank);
  els.taskArea.replaceChildren(wrapper);
}

function gapSelect(blank) {
  const options = ['<option value="">Выберите</option>']
    .concat(shuffle(blank.options).map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`))
    .join("");
  return `<select class="gap-select" data-answer="${escapeHtml(blank.answer)}" aria-label="Пропуск">${options}</select>`;
}

function renderScenario(task) {
  const shuffled = shuffle(task.steps);
  const list = document.createElement("div");
  list.className = "scenario-list";

  shuffled.forEach((step) => {
    const row = document.createElement("div");
    row.className = "scenario-row";
    row.dataset.answer = String(step.order);
    row.innerHTML = `
      <select aria-label="Порядковый номер шага">
        <option value="">Шаг</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>
      <span>${escapeHtml(step.text)}</span>
    `;
    list.appendChild(row);
  });

  els.taskArea.replaceChildren(list);
}

function checkAnswer() {
  if (state.mode === "choice") checkChoice();
  if (state.mode === "gaps") checkGaps();
  if (state.mode === "scenario") checkScenario();
  updateSummary();
}

function checkChoice() {
  const task = tasks.choice;
  const isCorrect = state.selectedChoice === task.correctId;
  document.querySelectorAll(".option").forEach((option) => {
    option.classList.toggle("correct", option.dataset.id === task.correctId);
    option.classList.toggle("wrong", state.selectedChoice === option.dataset.id && !isCorrect);
  });
  finishMode(isCorrect, isCorrect ? task.success : task.fail);
}

function checkGaps() {
  const selects = [...document.querySelectorAll(".gap-select")];
  const isCorrect = selects.every((select) => select.value === select.dataset.answer);
  selects.forEach((select) => {
    select.classList.toggle("correct", select.value === select.dataset.answer);
    select.classList.toggle("wrong", select.value !== select.dataset.answer);
  });
  finishMode(isCorrect, isCorrect ? tasks.gaps.success : tasks.gaps.fail);
}

function checkScenario() {
  const rows = [...document.querySelectorAll(".scenario-row")];
  const used = new Set();
  let unique = true;

  rows.forEach((row) => {
    const value = row.querySelector("select").value;
    if (value && used.has(value)) unique = false;
    if (value) used.add(value);
  });

  const isCorrect = unique && rows.every((row) => row.querySelector("select").value === row.dataset.answer);
  rows.forEach((row) => {
    const value = row.querySelector("select").value;
    row.classList.toggle("correct", value === row.dataset.answer);
    row.classList.toggle("wrong", value !== row.dataset.answer);
  });

  const message = !unique ? "Один номер шага выбран несколько раз. Каждый номер должен использоваться один раз." : tasks.scenario.fail;
  finishMode(isCorrect, isCorrect ? tasks.scenario.success : message);
}

function finishMode(isCorrect, message) {
  state.completed[state.mode] = true;
  state.score[state.mode] = isCorrect;
  showFeedback(message, isCorrect ? "good" : "bad");
}

function showHint() {
  showFeedback(tasks[state.mode].hintText, "info");
}

function showAnswer() {
  setReferenceOpen(true);

  if (state.mode === "choice") {
    state.selectedChoice = tasks.choice.correctId;
    renderChoice(tasks.choice);
    document.querySelectorAll(".option").forEach((option) => {
      option.classList.toggle("correct", option.dataset.id === tasks.choice.correctId);
    });
    showFeedback(tasks.choice.success, "good");
  }

  if (state.mode === "gaps") {
    document.querySelectorAll(".gap-select").forEach((select) => {
      select.value = select.dataset.answer;
      select.classList.add("correct");
    });
    showFeedback(tasks.gaps.success, "good");
  }

  if (state.mode === "scenario") {
    document.querySelectorAll(".scenario-row").forEach((row) => {
      row.querySelector("select").value = row.dataset.answer;
      row.classList.add("correct");
    });
    showFeedback(tasks.scenario.success, "good");
  }

  state.completed[state.mode] = true;
  state.score[state.mode] = true;
  updateSummary();
}

function showFeedback(message, type) {
  els.feedback.textContent = message;
  els.feedback.className = `feedback ${type}`;
}

function hideFeedback() {
  els.feedback.className = "feedback hidden";
  els.feedback.textContent = "";
}

function resetAll() {
  state.selectedChoice = null;
  state.choiceOptions = [];
  state.completed = { choice: false, gaps: false, scenario: false };
  state.score = { choice: false, gaps: false, scenario: false };
  setReferenceOpen(false);
  render();
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function setReferenceOpen(isOpen) {
  els.referencePanel.classList.toggle("open", isOpen);
  els.referencePanel.classList.toggle("collapsed", !isOpen);
  els.referenceToggle.setAttribute("aria-expanded", String(isOpen));
  els.referenceBody.classList.toggle("hidden", !isOpen);
  els.referenceToggleText.textContent = isOpen ? "Открыт. Нажми, чтобы закрыть." : "Закрыт. Нажми, чтобы открыть.";
}

function updateSummary() {
  const total = Object.keys(state.completed).length;
  const done = Object.values(state.completed).filter(Boolean).length;
  const score = Object.values(state.score).filter(Boolean).length;
  els.progressText.textContent = `${Math.round((done / total) * 100)}%`;
  els.doneText.textContent = `${done} / ${total}`;
  els.scoreText.textContent = String(score);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

els.tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    state.mode = tab.dataset.mode;
    if (state.mode === "choice") {
      state.selectedChoice = null;
      state.choiceOptions = [];
    }
    render();
  });
});

els.checkBtn.addEventListener("click", checkAnswer);
els.hintBtn.addEventListener("click", showHint);
els.answerBtn.addEventListener("click", showAnswer);
els.resetBtn.addEventListener("click", resetAll);
els.referenceToggle.addEventListener("click", () => {
  setReferenceOpen(els.referenceToggle.getAttribute("aria-expanded") !== "true");
});

render();
