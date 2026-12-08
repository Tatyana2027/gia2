const rounds = [
  { title: '1. Выбери время', items: [
    ['Our class starts at four on Mondays.', 'Present Simple', 'Занятие начинается в это время регулярно.'],
    ['Shh! The baby is sleeping.', 'Present Continuous', 'Ребёнок спит прямо сейчас.'],
    ['My cousins live in Kazan.', 'Present Simple', 'Это их постоянное место жительства.'],
    ['We’re staying with our aunt this week.', 'Present Continuous', 'Это временная ситуация.'],
    ['Ice melts when it gets warm.', 'Present Simple', 'Это общий факт.'],
    ['That’s our bus! It’s leaving!', 'Present Continuous', 'Автобус отъезжает сейчас.']
  ], options: ['Present Simple', 'Present Continuous'] },
  { title: '2. Собери форму', items: [
    ['My sister ___ (walk) to school every day.', 'walks', 'Every day указывает на привычку. С she добавляем -s.'],
    ['Look! She ___ (ride) her bike.', 'is riding', 'Действие сейчас. Ride теряет конечную e перед -ing.'],
    ['This week he ___ (walk) to school because the road is closed.', 'is walking', 'This week описывает временное изменение.'],
    ['She ___ (not cook) on weekdays.', "doesn't cook", 'Это регулярная ситуация. Используй отрицательный вспомогательный глагол для she и начальную форму основного глагола.'],
    ['They ___ (not listen) right now.', "aren't listening", 'Действие происходит сейчас. Согласуй вспомогательный глагол с they и добавь отрицание.'],
    ['___ your sister play every Saturday?', 'Does', 'Вопрос о привычке. Выбери вспомогательный глагол Present Simple для she.'],
    ['___ your sister playing right now?', 'Is', 'Вопрос о действии сейчас. Поставь вспомогательный глагол Present Continuous перед подлежащим.'],
    ['My brother ___ (study) English twice a week.', 'studies', 'В Present Simple согласная + y меняется на -ies.'],
    ['Look! He ___ (run) to the bus.', 'is running', 'Для короткого глагола с одной гласной перед конечной согласной проверь удвоение перед -ing.'],
    ['Mia / use the bus / every day? Напиши вопрос.', 'Does Mia use the bus every day?', 'Вопрос о привычке: вспомогательный глагол, подлежащее, затем начальная форма.'],
    ['Where / she / study / this week? Напиши вопрос.', 'Where is she studying this week?', 'После Where поставь вспомогательный глагол, который согласуется с she.'],
    ['They / play football / now? Напиши вопрос.', 'Are they playing football now?', 'Перенеси вспомогательный глагол перед подлежащим и проверь согласование с they.']
  ] },
  { title: '3. Сравни и исправь', items: [
    ['Ben ___ (have) breakfast right now.', 'is having', 'Have breakfast означает действие: завтракать.'],
    ['Ben ___ (have) two brothers.', 'has', 'Это факт о семье.'],
    ['I ___ (not understand) this question.', "don't understand", 'Understand обычно обозначает состояние.'],
    ['Исправь: Does Mia plays chess?', 'Does Mia play chess?', 'После Does используй play без -s.'],
    ['Исправь: Look! He playing basketball.', "Look! He's playing basketball.", 'Для действия в процессе нужен вспомогательный глагол, который согласуется с he.'],
    ['Преврати в вопрос: She is in Class 6B.', 'Is she in Class 6B?', 'Be — главный глагол. В общем вопросе он идёт перед подлежащим.'],
    ['Вставь краткий ответ: Are they watching TV? — No, ___.', "they aren't", 'Повтори подлежащее и отрицательную форму are.'],
    ['Переведи: Я читаю каждый вечер.', 'I read every evening.', 'Регулярное действие.'],
    ['Переведи: Я сейчас читаю.', ['I am reading now.', 'I am reading right now.'], 'Действие происходит сейчас.'],
    ['Соедини с usually и but: I walk to school. Today I’m getting a lift.', 'I usually walk to school, but today I am getting a lift.', 'Обычный маршрут — Present Simple, временное изменение — Present Continuous.']
  ] }
];
const writtenPractice = [
  { id: 'bracket-items', items: [
    ['He ___ (study) English every evening.', 'studies', 'Every evening описывает привычку. Проверь окончание после he.'],
    ['He ___ (study) English now.', 'is studying', 'Now показывает, что действие уже в процессе. Проверь оба слова в форме глагола.'],
    ['Look! She ___ (play) the piano.', 'is playing', 'Look! привлекает внимание к действию сейчас. Согласуй вспомогательный глагол с she.'],
    ['She usually ___ (play) the piano after lunch.', 'plays', 'Usually показывает, как часто это бывает. Проверь окончание после she.'],
    ['Listen! The twins ___ (sing) upstairs.', 'are singing', 'Пение слышно сейчас. The twins — это they.'],
    ['Dad ___ (make) soup at the moment.', 'is making', 'At the moment показывает действие сейчас. Проверь, что стало с конечной e.'],
    ['We often ___ (watch) films on Friday evenings.', 'watch', 'Often описывает привычку. С we используй начальную форму.'],
    ['She ___ (watch) a film now.', 'is watching', 'Now относится к этому моменту. Используй вспомогательный глагол и -ing.'],
    ['They ___ (not play) computer games on school nights.', "don't play", 'On school nights указывает на правило или привычку. Проверь отрицание после they.'],
    ['Look! He ___ (run) across the playground.', 'is running', 'Действие происходит сейчас. Перед -ing удвой последнюю согласную.'],
    ['My brother usually ___ (take) the bus to school.', 'takes', 'Usually указывает на обычный маршрут. My brother — это he.'],
    ['This week he ___ (walk) to school because the road is closed.', 'is walking', 'Из-за ремонта он временно ходит пешком. Используй форму для временной ситуации.']
  ] },
  { id: 'question-items', items: [
    ['he / study English / right now?', 'Is he studying English right now?', 'Сначала вспомогательный глагол, затем he и форма с -ing.'],
    ['he / study English / after school?', 'Does he study English after school?', 'Это вопрос о привычке. Проверь первый глагол и начальную форму study.'],
    ['he / usually / study in the library?', 'Does he usually study in the library?', 'Usually ставь после подлежащего, перед основным глаголом.'],
    ['she / play the piano / at the moment?', 'Is she playing the piano at the moment?', 'Это действие сейчас. Согласуй первый глагол с she.'],
    ['she / play the piano / on Mondays?', 'Does she play the piano on Mondays?', 'On Mondays — регулярное действие. После вспомогательного глагола не добавляй -s к play.'],
    ['they / wait for the bus / now?', 'Are they waiting for the bus now?', 'Now указывает на действие сейчас. Согласуй первый глагол с they.'],
    ['they / take the bus / every day?', 'Do they take the bus every day?', 'Every day указывает на привычку. Проверь вспомогательный глагол для they.'],
    ['Where / Mia / usually / do her homework?', 'Where does Mia usually do her homework?', 'Место ставит Where в начало. Usually идёт после Mia.'],
    ['What / the children / do / at the moment?', 'What are the children doing at the moment?', 'После What поставь вспомогательный глагол для the children.'],
    ['Where / Ben / stay / this week?', 'Where is Ben staying this week?', 'Временная ситуация. После Where поставь вспомогательный глагол для Ben.']
  ] }
];
const byId = id => document.getElementById(id);
function el(tag, text = '') {
  const item = document.createElement(tag);
  item.textContent = text;
  return item;
}

function normalize(text) {
  const fullForms = {
    "i'm": 'i am', "he's": 'he is', "she's": 'she is', "it's": 'it is',
    "you're": 'you are', "we're": 'we are', "they're": 'they are',
    "isn't": 'is not', "aren't": 'are not', "doesn't": 'does not', "don't": 'do not'
  };
  return text.toLowerCase().replace(/[’‘]/g, "'")
    .replace(/\b[a-z]+'[a-z]+\b/g, match => fullForms[match] ?? match)
    .replace(/[,.!?]/g, ' ').trim().replace(/\s+/g, ' ');
}
function showFeedback(node, right, message) {
  node.className = 'feedback' + (right ? ' right' : '');
  node.textContent = message;
}
let taskNumber = 0;
let correctAnswers = 0;
const grammarChecks = new Map();
const zoomChecks = new Map();
const wrongAttempts = new Map();
const repeatedErrors = new Map();

function noteMistake(task, value) {
  const submitted = normalize(value);
  if (!submitted || repeatedErrors.has(task)) return;
  if (!wrongAttempts.has(task)) wrongAttempts.set(task, submitted);
  else if (wrongAttempts.get(task) !== submitted) repeatedErrors.set(task, value.trim().replace(/\s+/g, ' ').slice(0, 60));
}
const total = [...rounds, ...writtenPractice].reduce((count, round) => count + round.items.length, 0);
function paintGrammar() {
  byId('grammar-progress').textContent = 'Верно: ' + correctAnswers + ' из ' + total;
}
for (const [index, round] of [...rounds, ...writtenPractice].entries()) {
  const block = round.id ? byId(round.id) : el('details');
  if (!round.id) {
    block.open = index === 0;
    block.append(el('summary', round.title));
    byId('grammar-rounds').append(block);
  }
  for (const [prompt, answer, explanation] of round.items) {
    const answers = [answer].flat();
    const form = el('form');
    const label = el('label', prompt);
    const field = el(round.options ? 'select' : 'input');
    const feedback = el('p');
    field.id = 'grammar-answer-' + (++taskNumber);
    label.htmlFor = field.id;
    field.lang = 'en';
    field.required = true;
    feedback.id = field.id + '-feedback';
    feedback.className = 'feedback';
    feedback.setAttribute('role', 'status');
    field.setAttribute('aria-describedby', feedback.id);
    if (round.options) {
      field.add(new Option('Выбери время', ''));
      for (const option of round.options) field.add(new Option(option, option));
    } else {
      field.autocomplete = 'off';
      field.spellcheck = false;
    }
    const check = el('button', 'Проверить');
    form.append(label, field, check, feedback);
    block.append(form);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const right = answers.some(value => normalize(value) === normalize(field.value));
      grammarChecks.set(field.id, right);
      if (!right) noteMistake('Грамматика №' + field.id.split('-').at(-1) + ' · ' + prompt.slice(0, 62), field.value);
      field.setAttribute('aria-invalid', String(!right));
      showFeedback(feedback, right, right ? '✓ Верно. ' + explanation
        : 'Попробуй ещё раз. ' + explanation);
      if (right) {
        field.disabled = true;
        check.disabled = true;
        correctAnswers++;
        paintGrammar();
      }
      paintResult();
    });
  }
}
paintGrammar();

const zoomField = byId('zoom-answer');
const zoomFeedback = byId('zoom-feedback');
const solved = new Map();
let roundIndex = 0;
function paintZoom() {
  const column = roundIndex % 4;
  const row = Math.floor(roundIndex / 4);
  byId('clues').style.backgroundPosition = (column / 3 * 100) + '% ' + (row * 20) + '%';
  byId('clues').setAttribute('aria-label', 'Две подсказки к раунду ' + (roundIndex + 1));
  byId('zoom-progress').textContent = 'Картинка ' + (roundIndex + 1) + ' из ' + zoomAnswers.length + ' · верно: ' + solved.size;
  zoomFeedback.textContent = '';
  zoomField.disabled = solved.has(roundIndex);
  byId('zoom-form').querySelector('button').disabled = zoomField.disabled;
  zoomField.value = solved.get(roundIndex) ?? '';
  zoomField.removeAttribute('aria-invalid');
  byId('zoom-prev').disabled = roundIndex === 0;
  byId('zoom-next').disabled = roundIndex === zoomAnswers.length - 1;
}
const optionalEnding = / (in the park|in the pool)$/;
byId('zoom-form').addEventListener('submit', event => {
  event.preventDefault();
  const model = zoomAnswers[roundIndex];
  const expected = normalize(model);
  const simplified = text => text.replace(optionalEnding, '');
  const right = simplified(normalize(zoomField.value)) === simplified(expected);
  zoomChecks.set(roundIndex, right);
  if (!right) noteMistake('Zoom In №' + (roundIndex + 1), zoomField.value);
  zoomField.setAttribute('aria-invalid', String(!right));
  if (right) {
    solved.set(roundIndex, zoomField.value.trim());
    paintZoom();
  }
  const attempt = normalize(zoomField.value);
  const words = attempt.split(' ');
  let hint = 'Проверь действие на картинке, форму с -ing и правописание.';
  if (words[0] !== expected.split(' ')[0]) hint = 'Посмотри, кто выполняет действие. Начни с He, She или They.';
  else if (words[1] !== expected.split(' ')[1]) hint = 'Проверь, какой вспомогательный глагол согласуется с подлежащим.';
  showFeedback(zoomFeedback, right, right ? '✓ Верно!' : 'Попробуй ещё раз. ' + hint);
  paintResult();
});
byId('zoom-prev').addEventListener('click', () => { roundIndex--; paintZoom(); });
byId('zoom-next').addEventListener('click', () => { roundIndex++; paintZoom(); });
paintZoom();


const resultForm = byId('result-form');
const studentName = byId('student-name');
const sendStatus = byId('send-status');
const combinedTotal = total + zoomAnswers.length;

function paintResult() {
  byId('result-summary').textContent = 'Верно: ' + (correctAnswers + solved.size) + ' из ' +
    combinedTotal + '. Проверено: ' + (grammarChecks.size + zoomChecks.size) + ' из ' + combinedTotal + '.';
}

try {
  const savedName = JSON.parse(localStorage.getItem('home:name'));
  if (typeof savedName === 'string') studentName.value = savedName;
} catch {}
paintResult();

resultForm.addEventListener('submit', async event => {
  event.preventDefault();
  const button = resultForm.querySelector('button');
  if (button.disabled) return;
  const name = studentName.value.trim();
  if (name.length < 2) {
    showFeedback(sendStatus, false, 'Напиши имя и фамилию.');
    studentName.focus();
    return;
  }
  const checked = grammarChecks.size + zoomChecks.size;
  if (checked < combinedTotal) {
    showFeedback(sendStatus, false, 'Сначала проверь ответы во всех заданиях. Осталось: ' + (combinedTotal - checked) + '.');
    return;
  }
  const score = correctAnswers + solved.size;
  const marks = [
    ...Array.from({ length: total }, (_, index) => grammarChecks.get('grammar-answer-' + (index + 1))),
    ...zoomAnswers.map((_, index) => zoomChecks.get(index))
  ];
  const query = new URLSearchParams({
    a: 'home-done',
    l: 'gia2-present-simple-vs-continuous',
    n: name,
    s: score,
    m: combinedTotal,
    f: checked,
    d: marks.map(Number).join(''),
    e: [...repeatedErrors].map(([task, value]) => task + ': ✗ ' + value).join('\n').slice(0, 1400) || '-'
  });
  button.disabled = true;
  showFeedback(sendStatus, false, 'Отправляю…');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch('https://functions.yandexcloud.net/d4e6a8hb8dpme19oj6i2?' + query, {
      cache: 'no-store',
      signal: controller.signal
    });
    if (!response.ok) throw new Error('Report request failed');
    const data = await response.json();
    if (data?.ok === false || data?.error) throw new Error('Report rejected');
    try { localStorage.setItem('home:name', JSON.stringify(name)); } catch {}
    studentName.readOnly = true;
    showFeedback(sendStatus, true, 'Результат отправлен: ' + score + ' из ' + combinedTotal + '.');
  } catch {
    showFeedback(sendStatus, false, 'Не удалось подтвердить отправку. Проверь интернет и попробуй снова.');
    button.disabled = false;
  } finally {
    clearTimeout(timeout);
  }
});
