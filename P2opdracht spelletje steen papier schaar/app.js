function playGame(userChoice) {
    const choices = ['steen', 'papier', 'schaar'];
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
  
    // Emoji vertalingen voor keuzes
    const emojiMap = {
      'steen': '🪨',
      'papier': '📄',
      'schaar': '✂️'
    };
  
    // Update keuzes met emoji's alleen de keuzes worden weergegeven
    document.getElementById('userChoice').innerText = emojiMap[userChoice];
    document.getElementById('computerChoice').innerText = emojiMap[computerChoice];
  
    // Bepaal het resultaat
    let result = '';
    if (userChoice === computerChoice) {
      result = `Gelijkspel! Beide kozen ${userChoice}.`;
    } else if (
      (userChoice === 'steen' && computerChoice === 'schaar') ||
      (userChoice === 'papier' && computerChoice === 'steen') ||
      (userChoice === 'schaar' && computerChoice === 'papier')
    ) {
      result = `Je wint! ${userChoice} verslaat ${computerChoice}.`;
    } else {
      result = `Je verliest! ${computerChoice} verslaat ${userChoice}.`;
    }
  
    // Resultaat tekst blijft tekstueel zonder emoji's
    document.getElementById('resultText').innerText = result;
  }
  