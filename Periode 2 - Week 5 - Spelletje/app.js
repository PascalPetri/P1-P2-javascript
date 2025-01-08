const gameScreen = document.getElementById('game-screen');
        const startButton = document.getElementById('start-button');
        const result = document.getElementById('result');
        const leaderboardList = document.getElementById('leaderboard-list');

        let startTime;
        let timeout;
        let topTimes = [];

        function startGame() {
            // Reset the screen and hide the start button
            gameScreen.style.backgroundColor = 'red';
            startButton.style.display = 'none';
            result.textContent = '';

            // Wait a random time before changing the color to green
            const randomDelay = Math.random() * 10000 + 1000; // Between 1 and 10 seconds

            timeout = setTimeout(() => {
                gameScreen.style.backgroundColor = 'green';
                startTime = Date.now(); // Record the start time

                gameScreen.addEventListener('click', checkReaction);
            }, randomDelay);
        }

        function checkReaction() {
            const reactionTime = Date.now() - startTime;
            result.textContent = `Reactietijd: ${reactionTime} ms`;

            // Add time to leaderboard
            updateLeaderboard(reactionTime);

            // Reset the game
            gameScreen.style.backgroundColor = '';
            startButton.style.display = 'block';

            gameScreen.removeEventListener('click', checkReaction);
            clearTimeout(timeout);
        }

        function updateLeaderboard(time) {
            topTimes.push(time);
            topTimes.sort((a, b) => a - b);
            if (topTimes.length > 5) {
                topTimes.pop(); // Keep only the top 5 times
            }

            renderLeaderboard();
        }

        function renderLeaderboard() {
            leaderboardList.innerHTML = '';
            topTimes.forEach((time, index) => {
                const listItem = document.createElement('li');
                const emoji = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '';
                listItem.textContent = `${emoji} ${index + 1}. ${time} ms`;
                leaderboardList.appendChild(listItem);
            });
        }

        startButton.addEventListener('click', startGame);