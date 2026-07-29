let selectedPet = null;
let petSize = 100; // starts normal size
let score = { correct: 0, wrong: 0 };

function selectPet(petType) {
  selectedPet = petType;
  // update UI to show selected pet
}function checkAnswer(isCorrect) {
  if (isCorrect) {
    score.correct++;
    if (score.correct >= 3) {
      showBalloons(); // trigger balloon pop fun
      score.correct = 0;
    }
  } else {
    score.wrong++;
    if (score.wrong >= 3) {
      petSize -= 10; // make pet smaller
      updatePetSize();
      score.wrong = 0;
    }
  }
}

function showBalloons() {
  // code to show balloons and let kid pop them
}
function updateProgress(subject, correct) {
  let progress = JSON.parse(localStorage.getItem('progress')) || {};
  progress[subject] = progress[subject] || { correct: 0, total: 0 };
  progress[subject].total++;
  if (correct) progress[subject].correct++;
  localStorage.setItem('progress', JSON.stringify(progress));
}

// Show report like "Jonny is lacking in nouns and addition"
function generateReport() {
  let progress = JSON.parse(localStorage.getItem('progress'));
  let report = '';
  if (progress.nouns.correct < 3) report += 'Jonny is lacking in nouns. ';
  if (progress.addition.correct < 3) report += 'Jonny needs work on addition. ';
  return report;
}