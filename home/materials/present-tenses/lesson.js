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
    ['She ___ (not cook) on weekdays.', "doesn't cook", 'После doesn’t поставь cook в начальной форме.'],
    ['They ___ (not listen) right now.', "aren't listening", 'Для they нужна форма are not и глагол с -ing.'],
    ['___ your sister play every Saturday?', 'Does', 'Вопрос о привычке. Для she используем Does.'],
    ['___ your sister playing right now?', 'Is', 'В вопросе о действии сейчас is стоит перед подлежащим.'],
    ['My brother ___ (study) English twice a week.', 'studies', 'В Present Simple согласная + y меняется на -ies.'],
    ['Look! He ___ (run) to the bus.', 'is running', 'В слове running удваиваем n.'],
    ['Mia / use the bus / every day? Напиши вопрос.', 'Does Mia use the bus every day?', 'Does + Mia + use.'],
    ['Where / she / study / this week? Напиши вопрос.', 'Where is she studying this week?', 'После Where ставим is.'],
    ['They / play football / now? Напиши вопрос.', 'Are they playing football now?', 'Are ставим перед they.']
  ] },
  { title: '3. Сравни и исправь', items: [
    ['Ben ___ (have) breakfast right now.', 'is having', 'Have breakfast означает действие: завтракать.'],
    ['Ben ___ (have) two brothers.', 'has', 'Это факт о семье.'],
    ['I ___ (not understand) this question.', "don't understand", 'Understand обычно обозначает состояние.'],
    ['Исправь: Does Mia plays chess?', 'Does Mia play chess?', 'После Does используй play без -s.'],
    ['Исправь: Look! He playing basketball.', "Look! He's playing basketball.", 'Добавь is перед формой playing.'],
    ['Преврати в вопрос: She is in Class 6B.', 'Is she in Class 6B?', 'Be — главный глагол. Перенеси is в начало.'],
    ['Вставь краткий ответ: Are they watching TV? — No, ___.', "they aren't", 'Повтори подлежащее и отрицательную форму are.'],
    ['Переведи: Я читаю каждый вечер.', 'I read every evening.', 'Регулярное действие.'],
    ['Переведи: Я сейчас читаю.', ['I am reading now.', 'I am reading right now.'], 'Действие происходит сейчас.'],
    ['Соедини с usually и but: I walk to school. Today I’m getting a lift.', 'I usually walk to school, but today I am getting a lift.', 'Обычный маршрут — Present Simple, временное изменение — Present Continuous.']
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
const total = rounds.reduce((count, round) => count + round.items.length, 0);
function paintGrammar() {
  byId('grammar-progress').textContent = 'Верно: ' + correctAnswers + ' из ' + total;
}
for (const [index, round] of rounds.entries()) {
  const details = el('details');
  details.open = index === 0;
  details.append(el('summary', round.title));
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
    details.append(form);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const right = answers.some(value => normalize(value) === normalize(field.value));
      field.setAttribute('aria-invalid', String(!right));
      showFeedback(feedback, right, right ? '✓ Верно. ' + explanation
        : 'Попробуй ещё раз. ' + explanation + ' Ответ: ' + answers[0]);
      if (right) {
        field.disabled = true;
        check.disabled = true;
        correctAnswers++;
        paintGrammar();
      }
    });
  }
  byId('grammar-rounds').append(details);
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
  zoomField.setAttribute('aria-invalid', String(!right));
  if (right) {
    solved.set(roundIndex, zoomField.value.trim());
    paintZoom();
  }
  showFeedback(zoomFeedback, right, right ? '✓ Верно. ' + model
    : 'Сверь подлежащее, am / is / are и форму с -ing. Пример: ' + model);
});
byId('zoom-model').addEventListener('click', () =>
  showFeedback(zoomFeedback, false, 'Пример: ' + zoomAnswers[roundIndex]));
byId('zoom-prev').addEventListener('click', () => { roundIndex--; paintZoom(); });
byId('zoom-next').addEventListener('click', () => { roundIndex++; paintZoom(); });
paintZoom();

const drawCards = ['run in the park', 'ride a bike', 'wash the dishes', 'play football',
  'listen to music', 'drink water', 'have lunch', 'eat an apple', 'read a book', 'watch TV',
  'cook dinner', 'sleep', 'swim in the pool', 'play the guitar', 'dance', 'draw a picture',
  'take a photo', 'shop', 'study English', 'play computer games', 'sing', 'clean the house'];
let previousCard;
byId('draw-pick').addEventListener('click', () => {
  const choices = drawCards.map((_, index) => index).filter(index => index !== previousCard);
  previousCard = choices[Math.floor(Math.random() * choices.length)];
  byId('draw-card').textContent = drawCards[previousCard];
  byId('draw-card').hidden = false;
  byId('draw-answer').textContent = zoomAnswers[previousCard];
  byId('draw-check').open = false;
  byId('draw-check').hidden = false;
});
