const card = document.getElementById('loveCard');
const message = document.getElementById('message');
const song = document.getElementById('loveSong');
const heartsContainer = document.getElementById('heartsContainer');
const quizContainer = document.getElementById('quiz');
const questionContainer = document.getElementById('question-container');
const nextButton = document.getElementById('next-btn');
const fugaSound = document.getElementById('fugaSound');


let currentQuestion = 0;

const questions = [
  {
    question: "Qual foi a data do nosso primeiro beijo?",
    answers: ["10 de Fevereiro", "9 DE SETEMBRO", " 10 de SETEMBRO"],
    correct: 3
  },
  {
    question: "Qual cor estávamos usando quando nos vimos pela primeira vez?",
    answers: ["AZUL", "BRANCO", "PRETO"],
    correct: 3
  },
  {
    question: "Onde foi nossa primeira viagem juntos?",
    answers: ["Praia", "PARQUE", "BEAT FEST"],
    correct: 3
  },
  {
    question: "Qual música so nosso namoro?",
    answers: ["LEAL", "PLANOS", "Pra Você Guardei o Amor"],
    correct: 2
  }
];


card.addEventListener('click', () => {
  const chance = Math.random(); // número entre 0 e 1

  if (chance <= 0.93) {
    // 90% de chance de fugir
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);
    card.style.position = 'absolute';
    card.style.left = `${x}px`;
    card.style.top = `${y}px`;

    // 👉 TOCA o som da fuga
    fugaSound.currentTime = 0; // Garante que toca do início
    fugaSound.play().catch(() => {});

    return; // NÃO mostra a mensagem
  }

  // 10% de chance: executa o normal (mensagem, música, quiz)
  card.style.display = 'none';
  message.style.display = 'block';
  song.volume = 0.5;
  song.play().catch(() => {});
  generateHearts();

  setTimeout(() => {
    quizContainer.style.display = 'block';
    showQuestion();
  }, 3000);
});



function generateHearts() {
  setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (3 + Math.random() * 2) + 's';
    heart.innerText = '❤️';

    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 5000);
  }, 300);
}

function showQuestion() {
  resetState();
  let q = questions[currentQuestion];
  questionContainer.innerHTML = `<p><strong>${q.question}</strong></p>`;
  q.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.innerText = answer;
    button.classList.add('answer-btn');
    if (index === q.correct) {
      button.dataset.correct = true;
    }
    button.addEventListener('click', selectAnswer);
    questionContainer.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = 'none';
  questionContainer.innerHTML = '';
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const correct = selectedBtn.dataset.correct === "true";
  if (correct) {
    selectedBtn.style.backgroundColor = "#b6f2c4"; // verde
  } else {
    selectedBtn.style.backgroundColor = "#f2b6b6"; // vermelho
  }

  Array.from(document.getElementsByClassName('answer-btn')).forEach(btn => {
    btn.disabled = true;
  });

  nextButton.style.display = 'inline-block';
}

nextButton.addEventListener('click', () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showFinalMessage();
  }
});

function showFinalMessage() {
  quizContainer.innerHTML = `
    <h3>Parabéns, amor! 💖</h3>
    <p>Você conhece muito bem nosso relacionamento. Te amo!</p>

    <div class="heart-buttons">
      <a href="https://photos.google.com/u/1/album/AF1QipNDU73GF7_1Tgkyehl9iS0cf50VDJzkW4_TLrdi/photo/AF1QipPYG8TTLFC-XX_9oCYhpT3XryxvTMsfvEzbVmXe" target="_blank" class="heart-btn">💖</a>
      <a href="https://photos.google.com/u/1/search/CglGYXZvcml0YXMiCBIGCgQ6AggBKOT7556WMw%3D%3D/photo/AF1QipNxsiQkLyL2b1LyO6tLFQfEMDOI9A9VSk-usrP-" target="_blank" class="heart-btn">💖</a>
      <a href="https://photos.google.com/u/0/album/AF1QipP3oMY88cm1hbLJ3ZsT-VwscmRBq7FXozD0xu4f/photo/AF1QipNLzsmcrmtSyGd4C9tNs6ssPW7ubrqfLX-l87lb" target="_blank" class="heart-btn">💖</a>
    </div>
  `;
}


