document.addEventListener('DOMContentLoaded', () => {
  const generateButton = document.getElementById('generateButton');
  const spellArea = document.getElementById('spellArea');
  const ingredientsList = document.getElementById('ingredientsList');

  const ingredients = Array.from(ingredientsList.querySelectorAll('li')).map(li => li.textContent);
  let countdownInterval;

  generateButton.addEventListener('click', runCountdown);

  function runCountdown() {
    generateButton.disabled = true;
    clearInterval(countdownInterval);

    let count = 3;
    spellArea.innerHTML = `<span class="countdown">${count}</span>`;
    spellArea.style.backgroundColor = getRandomColor();

    countdownInterval = setInterval(() => {
      count--;
      if (count > 0) {
        spellArea.innerHTML = `<span class="countdown">${count}</span>`;
        spellArea.style.backgroundColor = getRandomColor();
      } else {
        clearInterval(countdownInterval);
        showSpell();
      }
    }, 1000);
  }

  function showSpell() {
    const randomIndex = Math.floor(Math.random() * ingredients.length);
    const chosenIngredient = ingredients[randomIndex];

    spellArea.innerHTML = `✨ You cast a spell using ${chosenIngredient}! ✨`;
    spellArea.style.backgroundColor = getRandomColor();
    generateButton.disabled = false;
  }

  function getRandomColor() {
    const colors = ['#4a3a7a', '#5a4a8a', '#3a2a6a', '#6a5a9a', '#4a5a8a', '#7a4a8a'];
    return colors[Math.floor(Math.random() * colors.length)];
  }
});