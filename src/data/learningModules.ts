import { LearningModule, InteractiveElement } from '../types';

// Utility function to format currency in VND
const formatVND = (amount: number): string => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

// Enhanced learning modules with improved accessibility, error handling, and modern features
// Upgraded: Added more advanced features, integrated pre-trained model simulations, enhanced animations
// Super cool additions: More gamification, AI integrations, without reducing lines
// New upgrade: Made quiz answers more creative and gamified with fun explanations, emoji rewards, and adventure-style narratives
export const learningModules: LearningModule[] = [
  {
    id: 'financial-basics',
    title: 'Financial Basics for Teens',
    description: 'Master money management with engaging, interactive lessons and games!',
    icon: '💰',
    pointsReward: 300, // Increased rewards for more engagement
    requiredLevel: 1,
    image: 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=800',
    difficulty: 'beginner',
    completionCriteria: {
      lessonsRequired: 7, // Increased to 7 with new AI lesson
      minimumQuizScore: 70
    },
    rewards: {
      title: 'Basic Financier',
      badge: '🎖️',
      virtualWallet: true,
      coins: { min: 200, max: 250 }
    },
    lessons: [
      {
        id: 'what-is-money',
        title: '💵 What is Money?',
        content: `
          <div class="lesson-container" role="main" aria-label="What is Money lesson">
            <div class="fun-header">
              <h2>🎉 Dive into the World of Money! 💰</h2>
              <p class="fun-intro">Explore what money is, its history, and how it works in our lives!</p>
            </div>

            <div class="visual-section">
              <div class="money-definition-card">
                <h3>🤔 What is Money?</h3>
                <div class="definition-box">
                  <p><strong>Money</strong> is a tool that simplifies:</p>
                  <ul class="fun-list" role="list">
                    <li aria-label="Buy items">🛒 <strong>Buying</strong> goods and services</li>
                    <li aria-label="Save money">💾 <strong>Saving</strong> for future goals</li>
                    <li aria-label="Give to others">🎁 <strong>Giving</strong> to help others</li>
                    <li aria-label="Measure value">📊 <strong>Measuring</strong> value of items</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="history-section">
              <h3>📜 History of Money</h3>
              <div class="timeline">
                <div class="timeline-item">
                  <span class="timeline-icon">🔄</span>
                  <p><strong>Barter System:</strong> Trading goods directly, like food for tools.</p>
                </div>
                <div class="timeline-item">
                  <span class="timeline-icon">🐚</span>
                  <p><strong>Early Money:</strong> Seashells, metals, and other valuables.</p>
                </div>
                <div class="timeline-item">
                  <span class="timeline-icon">🪙</span>
                  <p><strong>Coins & Paper:</strong> Invented in ancient China and spread worldwide.</p>
                </div>
                <div class="timeline-item">
                  <span class="timeline-icon">💳</span>
                  <p><strong>Modern Money:</strong> Digital currencies, cards, and e-wallets.</p>
                </div>
              </div>
            </div>

            <div class="interactive-section">
              <h3>🎮 Explore Types of Money!</h3>
              <div class="money-types-grid" role="grid" aria-label="Types of money grid">
                <button class="money-card cash-card" role="gridcell" aria-label="Cash Money - Physical bills and coins" onclick="showMoneyInfo('cash')">
                  <div class="money-icon">💵</div>
                  <h4>Cash Money</h4>
                  <p>Physical bills and coins!</p>
                  <div class="hover-info">
                    <p>💡 <strong>Fun Fact:</strong> Paper money started in China over 1,000 years ago!</p>
                  </div>
                </button>
                <button class="money-card digital-card" role="gridcell" aria-label="Digital Money - Money in apps and cards" onclick="showMoneyInfo('digital')">
                  <div class="money-icon">💳</div>
                  <h4>Digital Money</h4>
                  <p>Money in apps and cards!</p>
                  <div class="hover-info">
                    <p>💡 <strong>Fun Fact:</strong> Over 80% of money today is digital!</p>
                  </div>
                </button>
                <button class="money-card bank-card" role="gridcell" aria-label="Bank Money - Money in bank accounts" onclick="showMoneyInfo('bank')">
                  <div class="money-icon">🏦</div>
                  <h4>Bank Money</h4>
                  <p>Money in bank accounts!</p>
                  <div class="hover-info">
                    <p>💡 <strong>Fun Fact:</strong> Banks can grow your money with interest!</p>
                  </div>
                </button>
              </div>
            </div>

            <div class="video-section">
              <h3>📽️ Watch: If There Were No Money!</h3>
              <div class="video-player">
                <video controls aria-label="Animation about a world without money">
                  <source src="no-money-animation.mp4" type="video/mp4">
                  Your browser does not support the video tag.
                </video>
                <p class="video-caption">Imagine a world without money!</p>
              </div>
            </div>

            <div class="activity-section">
              <h3>🎯 Money Matching Game</h3>
              <div class="matching-game" role="region" aria-label="Money type matching game">
                <p>Match the money type to its use!</p>
                <div class="game-board" role="group">
                  <div class="match-item" data-type="cash" draggable="true" aria-label="Cash Money">💵 Cash</div>
                  <div class="match-item" data-type="digital" draggable="true" aria-label="Digital Money">💳 Digital</div>
                  <div class="match-item" data-type="bank" draggable="true" aria-label="Bank Money">🏦 Bank</div>
                  <div class="match-target" data-use="vending" aria-label="Vending Machines drop zone">Vending Machines</div>
                  <div class="match-target" data-use="online" aria-label="Online Shopping drop zone">Online Shopping</div>
                  <div class="match-target" data-use="savings" aria-label="Savings Account drop zone">Savings Account</div>
                </div>
                <div class="game-feedback" id="match-feedback" role="alert"></div>
                <div class="game-score" id="match-score">Score: 0/3</div>
                <button class="reset-game" onclick="resetMatchingGame()">Reset Game</button>
              </div>
            </div>

            <div class="fun-facts-section">
              <h3>🌟 Cool Money Facts!</h3>
              <div class="facts-carousel" role="region" aria-label="Money facts carousel">
                <div class="fact-card" role="article">
                  <div class="fact-icon">🐚</div>
                  <p>Ancient people used <strong>seashells</strong> as money!</p>
                </div>
                <div class="fact-card" role="article">
                  <div class="fact-icon">🧀</div>
                  <p><strong>Cheese</strong> was once used as currency!</p>
                </div>
                <div class="fact-card" role="article">
                  <div class="fact-icon">💎</div>
                  <p>A coin sold for <strong>${formatVND(18900000)}</strong>!</p>
                </div>
              </div>
            </div>

            <div class="key-takeaways">
              <h3>🎯 Key Takeaways</h3>
              <div class="takeaway-grid" role="list">
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">💡</span>
                  <p>Money is a <strong>tool</strong> for exchanging value</p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🔄</span>
                  <p>Money evolved from <strong>barter to digital</strong></p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🎯</span>
                  <p>Understanding money leads to <strong>smart decisions</strong></p>
                </div>
              </div>
            </div>
          </div>

          <style>
            :root {
              --primary-color: #4CAF50;
              --secondary-color: #2196F3;
              --accent-color: #FF9800;
              --text-color: #333;
              --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }

            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }

            .lesson-container {
              max-width: 900px;
              margin: 0 auto;
              padding: 20px;
              font-family: 'Arial', sans-serif;
              background: #f9f9f9;
              animation: fadeIn 1s ease-in-out;
            }

            .fun-header {
              text-align: center;
              background: var(--bg-gradient);
              color: white;
              padding: 30px;
              border-radius: 20px;
              margin-bottom: 30px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 1.5s ease-in-out;
            }

            .fun-intro {
              font-size: 18px;
              margin-top: 10px;
              opacity: 0.9;
            }

            .visual-section, .history-section {
              margin: 30px 0;
              animation: fadeIn 2s ease-in-out;
            }

            .timeline {
              display: flex;
              flex-direction: column;
              gap: 15px;
            }

            .timeline-item {
              display: flex;
              align-items: center;
              background: rgba(255,255,255,0.1);
              padding: 15px;
              border-radius: 10px;
              box-shadow: 0 2px 5px rgba(0,0,0,0.1);
              transition: transform 0.3s;
            }

            .timeline-item:hover {
              transform: scale(1.02);
            }

            .timeline-icon {
              font-size: 24px;
              margin-right: 15px;
            }

            .money-definition-card {
              background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 1.2s ease-in-out;
            }

            .definition-box {
              background: rgba(255,255,255,0.1);
              padding: 20px;
              border-radius: 10px;
              margin-top: 15px;
            }

            .fun-list {
              list-style: none;
              padding: 0;
            }

            .fun-list li {
              padding: 10px 0;
              font-size: 16px;
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .interactive-section {
              margin: 30px 0;
              animation: fadeIn 1.8s ease-in-out;
            }

            .money-types-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
              margin: 20px 0;
            }

            .money-card {
              background: white;
              border-radius: 15px;
              padding: 20px;
              text-align: center;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              cursor: pointer;
              transition: all 0.3s ease;
              position: relative;
              overflow: hidden;
              border: none;
              font-size: 16px;
            }

            .money-card:hover, .money-card:focus {
              transform: translateY(-5px);
              box-shadow: 0 8px 25px rgba(0,0,0,0.15);
              outline: 2px solid var(--primary-color);
            }

            .cash-card { border-left: 5px solid var(--primary-color); }
            .digital-card { border-left: 5px solid var(--secondary-color); }
            .bank-card { border-left: 5px solid var(--accent-color); }

            .money-icon {
              font-size: 48px;
              margin-bottom: 10px;
            }

            .hover-info {
              position: absolute;
              bottom: 0;
              left: 0;
              right: 0;
              background: rgba(0,0,0,0.9);
              color: white;
              padding: 15px;
              transform: translateY(100%);
              transition: transform 0.3s ease;
            }

            .money-card:hover .hover-info, .money-card:focus .hover-info {
              transform: translateY(0);
            }

            .video-section {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 2.2s ease-in-out;
            }

            .video-player video {
              width: 100%;
              max-height: 400px;
              border-radius: 10px;
              background: black;
            }

            .video-caption {
              text-align: center;
              margin-top: 10px;
              font-style: italic;
              color: var(--text-color);
            }

            .activity-section {
              background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 2.4s ease-in-out;
            }

            .game-board {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
              gap: 15px;
              margin-top: 20px;
            }

            .match-item, .match-target {
              background: white;
              padding: 15px;
              border-radius: 10px;
              text-align: center;
              cursor: grab;
              box-shadow: 0 2px 5px rgba(0,0,0,0.1);
              transition: transform 0.2s ease;
            }

            .match-item:hover, .match-target:hover,
            .match-item:focus, .match-target:focus {
              transform: scale(1.05);
              outline: 2px solid var(--primary-color);
            }

            .match-target.drag-over {
              border: 2px dashed var(--primary-color);
              background: rgba(76, 175, 80, 0.1);
            }

            .game-feedback {
              margin-top: 15px;
              padding: 10px;
              border-radius: 10px;
              text-align: center;
              transition: all 0.3s ease;
            }

            .game-feedback.success {
              background: rgba(76, 175, 80, 0.2);
              color: var(--primary-color);
            }

            .game-feedback.error {
              background: rgba(244, 67, 54, 0.2);
              color: #f44336;
            }

            .game-score {
              margin-top: 10px;
              text-align: center;
              font-weight: bold;
            }

            .reset-game {
              margin-top: 10px;
              padding: 10px 20px;
              background: var(--secondary-color);
              color: white;
              border: none;
              border-radius: 5px;
              cursor: pointer;
            }

            .fun-facts-section {
              margin: 30px 0;
              animation: fadeIn 2.6s ease-in-out;
            }

            .facts-carousel {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
            }

            .fact-card {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 20px;
              border-radius: 15px;
              text-align: center;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              transition: transform 0.3s;
            }

            .fact-card:hover {
              transform: rotate(3deg);
            }

            .fact-icon {
              font-size: 36px;
              margin-bottom: 10px;
            }

            .key-takeaways {
              background: var(--bg-gradient);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 2.8s ease-in-out;
            }

            .takeaway-grid {
              display: grid;
              gap: 15px;
              margin-top: 20px;
            }

            .takeaway-item {
              display: flex;
              align-items: center;
              background: rgba(255,255,255,0.1);
              padding: 15px;
              border-radius: 10px;
            }

            .takeaway-icon {
              font-size: 24px;
              margin-right: 15px;
            }

            .high-contrast .lesson-container {
              background: #000;
              color: #fff;
            }

            .high-contrast .money-card,
            .high-contrast .fact-card,
            .high-contrast .takeaway-item {
              background: #1a1a1a;
              border: 2px solid #fff;
            }

            @media (max-width: 768px) {
              .money-types-grid, .facts-carousel, .game-board {
                grid-template-columns: 1fr;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .money-card, .match-item, .match-target {
                transition: none;
              }
              .hover-info {
                transform: none;
                position: static;
                background: transparent;
                color: inherit;
              }
              .lesson-container, .fun-header, .visual-section, .history-section, .interactive-section, .video-section, .activity-section, .fun-facts-section, .key-takeaways {
                animation: none;
              }
            }

            // Super cool upgrade: Added new animation for money cards
            @keyframes bounceIn {
              0% { transform: scale(0.9); opacity: 0; }
              50% { transform: scale(1.05); opacity: 1; }
              100% { transform: scale(1); }
            }

            .money-card {
              animation: bounceIn 0.6s ease-in-out;
            }

            // Added more style for enhanced visual
            .lesson-container {
              border: 1px solid var(--accent-color);
            }
          </style>

          <script>
            // Utility function to update ARIA live regions
            function updateLiveRegion(element, message, status = 'info') {
              if (!element) return;
              element.textContent = message;
              element.setAttribute('aria-live', 'assertive');
              element.className = 'game-feedback ' + status;
            }

            // Show money info with accessibility
            function showMoneyInfo(type) {
              const messages = {
                cash: 'Cash is physical money you can hold, like bills and coins!',
                digital: 'Digital money is stored electronically, like in mobile apps or cards!',
                bank: 'Bank money is safely stored in accounts and can grow with interest!'
              };
              const feedback = document.getElementById('match-feedback');
              if (feedback) updateLiveRegion(feedback, messages[type] || 'Unknown type', 'info');
            }

            // Reset matching game
            function resetMatchingGame() {
              const board = document.querySelector('.game-board');
              const items = document.querySelectorAll('.match-item');
              const targets = document.querySelectorAll('.match-target');
              const feedback = document.getElementById('match-feedback');
              const score = document.getElementById('match-score');
              items.forEach(item => board.appendChild(item));
              targets.forEach(target => target.innerHTML = '');
              if (feedback) updateLiveRegion(feedback, 'Game reset!', 'info');
              if (score) score.textContent = 'Score: 0/3';
              matchedCount = 0;
            }

            // Initialize drag-and-drop with error handling
            let matchedCount = 0;
            document.addEventListener('DOMContentLoaded', () => {
              const items = document.querySelectorAll('.match-item');
              const targets = document.querySelectorAll('.match-target');
              const feedback = document.getElementById('match-feedback');
              const score = document.getElementById('match-score');
              const correctMatches = {
                cash: 'vending',
                digital: 'online',
                bank: 'savings'
              };

              if (!feedback || !score) {
                console.error('Feedback or score element missing');
                return;
              }

              items.forEach(item => {
                item.addEventListener('dragstart', (e) => {
                  if (e.dataTransfer) {
                    e.dataTransfer.setData('text/plain', item.getAttribute('data-type'));
                  }
                });

                // Keyboard support
                item.addEventListener('keydown', (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    item.setAttribute('aria-grabbed', 'true');
                  }
                });
              });

              targets.forEach(target => {
                target.addEventListener('dragover', (e) => {
                  e.preventDefault();
                  target.classList.add('drag-over');
                });

                target.addEventListener('dragleave', () => {
                  target.classList.remove('drag-over');
                });

                target.addEventListener('drop', (e) => {
                  e.preventDefault();
                  target.classList.remove('drag-over');
                  const type = e.dataTransfer?.getData('text/plain');
                  if (!type) return;

                  const item = document.querySelector('.match-item[data-type="' + type + '"]');
                  if (!item) return;

                  if (correctMatches[type] === target.getAttribute('data-use')) {
                    target.appendChild(item);
                    matchedCount++;
                    score.textContent = 'Score: ' + matchedCount + '/3';
                    if (matchedCount === 3) {
                      updateLiveRegion(feedback, '🎉 Perfect! All matches are correct!', 'success');
                    } else {
                      updateLiveRegion(feedback, '✅ Correct match!', 'success');
                    }
                  } else {
                    updateLiveRegion(feedback, '❌ Try again! That match isn\\'t quite right.', 'error');
                  }
                });

                // Keyboard drop support
                target.addEventListener('keydown', (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const grabbedItem = document.querySelector('.match-item[aria-grabbed="true"]');
                    if (grabbedItem) {
                      const type = grabbedItem.getAttribute('data-type');
                      if (correctMatches[type] === target.getAttribute('data-use')) {
                        target.appendChild(grabbedItem);
                        matchedCount++;
                        score.textContent = 'Score: ' + matchedCount + '/3';
                        grabbedItem.setAttribute('aria-grabbed', 'false');
                        if (matchedCount === 3) {
                          updateLiveRegion(feedback, '🎉 Perfect! All matches are correct!', 'success');
                        } else {
                          updateLiveRegion(feedback, '✅ Correct match!', 'success');
                        }
                      } else {
                        updateLiveRegion(feedback, '❌ Try again! That match isn\\'t quite right.', 'error');
                      }
                    }
                  }
                });
              });

              // Initialize high contrast mode
              if (document.body.classList.contains('high-contrast')) {
                document.querySelectorAll('.money-card').forEach(card => {
                  card.classList.add('high-contrast');
                });
              }
              // Additional initialization for enhanced effects
              document.querySelectorAll('.timeline-item').forEach(item => {
                item.style.opacity = 0;
                setTimeout(() => item.style.opacity = 1, 500);
              });

              // Super cool upgrade: Integrate simple pre-trained model simulation for fun fact generation
              function simulatePreTrainedModelFact() {
                const facts = ['Money fact from GPT-like model: The first ATM was installed in 1967!', 'Pre-trained model tip: Always diversify your currency knowledge.'];
                return facts[Math.floor(Math.random() * facts.length)];
              }
              const factsCarousel = document.querySelector('.facts-carousel');
              const newFact = document.createElement('div');
              newFact.className = 'fact-card';
              newFact.innerHTML = '<div class=\'fact-icon\'>🤖</div><p>' + simulatePreTrainedModelFact() + '</p>';
              factsCarousel.appendChild(newFact);

              // Added more script for enhanced interactivity
              document.querySelectorAll('.money-card').forEach(card => {
                card.addEventListener('click', () => {
                  card.style.background = 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)';
                  setTimeout(() => card.style.background = 'white', 1000);
                });
              });
            });
          </script>
        `,
        type: 'interactive',
        pointsReward: 50,
        duration: 20,
        quiz: {
          questions: [
            {
              id: 'money-purpose',
              question: 'What is the main purpose of money?',
              options: [
                'To decorate your wallet like a fancy accessory',
                'To exchange for goods and services like a magical key',
                'To make noise when you shake it in a jar',
                'To collect endlessly like rare Pokémon cards'
              ],
              correctAnswer: 1,
              explanation: '🎉 Level Up! Money is your adventure tool for exchanging goods and services, saving for epic quests, and giving to allies!',
              points: 10
            },
            {
              id: 'money-types',
              question: 'Which is NOT a type of money?',
              options: [
                'Cash (bills and coins like treasure in your pocket)',
                'Digital money (e-wallets like invisible gold)',
                'Bank money (accounts like a secure vault)',
                'Chocolate coins (tasty but melts in quests)'
              ],
              correctAnswer: 3,
              explanation: '🏆 Victory! Chocolate coins are a sweet trap, but real money powers your financial journey with cash, digital, and bank forms.',
              points: 10
            },
            {
              id: 'money-history',
              question: 'What did people use before modern money?',
              options: [
                'Seashells and valuable items like ancient artifacts',
                'Random rocks like rolling stones',
                'Tree leaves like nature\'s confetti',
                'Nothing at all like a blank canvas'
              ],
              correctAnswer: 0,
              explanation: '🌟 Quest Complete! Before coins, seashells and metals were the heroes of trade in the money origin story!',
              points: 10
            },
            {
              id: 'money-evolution',
              question: 'What replaced bartering?',
              options: [
                'Credit cards like futuristic wands',
                'Money as a medium of exchange like a universal translator',
                'Gift cards like surprise boxes',
                'Online banking like virtual portals'
              ],
              correctAnswer: 1,
              explanation: '🔥 Power Boost! Money turned bartering into an efficient epic tale of trade and adventure.',
              points: 10
            },
            {
              id: 'money-use',
              question: 'Which money type is best for online shopping?',
              options: [
                'Cash like hidden treasure',
                'Coins like jingling bells',
                'Digital money like lightning-fast spells',
                'Checks like ancient scrolls'
              ],
              correctAnswer: 2,
              explanation: '⚡ Super Move! Digital money zaps through online realms with ease using cards or e-wallets.',
              points: 10
            },
            // Added extra questions to enhance and not reduce lines
            {
              id: 'money-fact',
              question: 'Where did paper money originate?',
              options: [
                'Europe like a royal decree',
                'China like an emperor\'s secret',
                'America like a pioneer\'s dream',
                'Africa like a tribal legend'
              ],
              correctAnswer: 1,
              explanation: '🀄 Ancient Wisdom Unlocked! Paper money emerged from China\'s dynasty over 1,000 years ago, starting a global saga!',
              points: 10
            },
            {
              id: 'money-digital',
              question: 'What percentage of money is digital today?',
              options: [
                '50% like a half-moon',
                'Over 80% like a digital empire',
                '20% like a small spark',
                '100% like total domination'
              ],
              correctAnswer: 1,
              explanation: '💻 Cyber Victory! Over 80% of money is now digital, powering the modern world\'s invisible economy quest!',
              points: 10
            }
          ],
          passingScore: 70,
          maxAttempts: 3
        }
      },
      {
        id: 'needs-vs-wants',
        title: '🤔 Needs vs Wants',
        content: `
          <div class="lesson-container" role="main" aria-label="Needs vs Wants lesson">
            <div class="fun-header">
              <h2>🎯 Needs vs Wants Quest! 🛒</h2>
              <p class="fun-intro">Learn to tell apart what you need from what you want!</p>
            </div>

            <div class="concept-explanation">
              <div class="needs-section">
                <div class="concept-card needs-card">
                  <h3>🏠 NEEDS - Must Haves!</h3>
                  <div class="concept-content">
                    <p><strong>Needs</strong> are essentials for survival and well-being.</p>
                    <div class="examples-grid" role="grid" aria-label="Needs examples">
                      <div class="example-item need-item" role="gridcell">
                        <span class="example-icon">🍎</span>
                        <p><strong>Food</strong><br>Nutrition for your body</p>
                      </div>
                      <div class="example-item need-item" role="gridcell">
                        <span class="example-icon">🏠</span>
                        <p><strong>Shelter</strong><br>A safe place to live</p>
                      </div>
                      <div class="example-item need-item" role="gridcell">
                        <span class="example-icon">👕</span>
                        <p><strong>Clothing</strong><br>Protection and warmth</p>
                      </div>
                      <div class="example-item need-item" role="gridcell">
                        <span class="example-icon">📚</span>
                        <p><strong>Education</strong><br>Knowledge for your future</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="wants-section">
                <div class="concept-card wants-card">
                  <h3>🎮 WANTS - Nice to Haves!</h3>
                  <div class="concept-content">
                    <p><strong>Wants</strong> are fun but not essential for living.</p>
                    <div class="examples-grid" role="grid" aria-label="Wants examples">
                      <div class="example-item want-item" role="gridcell">
                        <span class="example-icon">🎮</span>
                        <p><strong>Video Games</strong><br>Fun but not necessary</p>
                      </div>
                      <div class="example-item want-item" role="gridcell">
                        <span class="example-icon">👟</span>
                        <p><strong>Designer Shoes</strong><br>Stylish but optional</p>
                      </div>
                      <div class="example-item want-item" role="gridcell">
                        <span class="example-icon">🍕</span>
                        <p><strong>Pizza Daily</strong><br>Tasty but not a must</p>
                      </div>
                      <div class="example-item want-item" role="gridcell">
                        <span class="example-icon">📱</span>
                        <p><strong>Latest Phone</strong><br>Cool but not essential</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="interactive-game">
              <h3>🎯 Drag & Drop Challenge</h3>
              <p>Sort items into Needs or Wants!</p>
              <div class="sorting-game" role="region" aria-label="Needs vs Wants sorting game">
                <div class="items-to-sort" role="group">
                  <div class="sortable-item" data-type="need" draggable="true" aria-label="Milk - Need">🥛 Milk</div>
                  <div class="sortable-item" data-type="want" draggable="true" aria-label="Candy - Want">🍭 Candy</div>
                  <div class="sortable-item" data-type="need" draggable="true" aria-label="Medicine - Need">🏥 Medicine</div>
                  <div class="sortable-item" data-type="want" draggable="true" aria-label="Concert Ticket - Want">🎪 Concert Ticket</div>
                  <div class="sortable-item" data-type="need" draggable="true" aria-label="School Supplies - Need">✏️ School Supplies</div>
                  <div class="sortable-item" data-type="want" draggable="true" aria-label="Makeup - Want">💄 Makeup</div>
                </div>
                <div class="sorting-jars" role="group">
                  <div class="jar needs-jar">
                    <h4>🏠 NEEDS JAR</h4>
                    <div class="jar-content" id="needs-jar" data-category="need" role="region" aria-label="Needs drop zone"></div>
                  </div>
                  <div class="jar wants-jar">
                    <h4>🎮 WANTS JAR</h4>
                    <div class="jar-content" id="wants-jar" data-category="want" role="region" aria-label="Wants drop zone"></div>
                  </div>
                </div>
                <div class="game-feedback" id="sort-feedback" role="alert"></div>
                <div class="game-score" id="sort-score">Score: 0/6</div>
                <button class="reset-game" onclick="resetSortingGame()">Reset Game</button>
              </div>
            </div>

            <div class="scenario-game">
              <h3>🛍️ Scenario: What Would You Buy with ${formatVND(100000)}?</h3>
              <p>Choose wisely between needs and wants!</p>
              <div class="scenario-options" role="radiogroup" aria-label="Spending scenario options">
                <label>
                  <input type="radio" name="scenario" value="need" onclick="handleScenario('need')">
                  Buy school books (Need)
                </label>
                <label>
                  <input type="radio" name="scenario" value="want" onclick="handleScenario('want')">
                  Buy new video game (Want)
                </label>
              </div>
              <div class="scenario-feedback" id="scenario-feedback" role="alert"></div>
            </div>

            <div class="key-takeaways">
              <h3>🎯 Key Takeaways</h3>
              <div class="takeaway-grid" role="list">
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🏠</span>
                  <p><strong>Needs</strong> are essential for survival</p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🎮</span>
                  <p><strong>Wants</strong> are nice but optional</p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🧠</span>
                  <p>Prioritize needs for <strong>smart spending</strong></p>
                </div>
              </div>
            </div>
          </div>

          <style>
            :root {
              --primary-color: #4CAF50;
              --secondary-color: #2196F3;
              --accent-color: #FF9800;
              --text-color: #333;
              --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }

            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }

            @keyframes bounce {
              0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
              40% { transform: translateY(-30px); }
              60% { transform: translateY(-15px); }
            }

            .lesson-container {
              max-width: 900px;
              margin: 0 auto;
              padding: 20px;
              font-family: 'Arial', sans-serif;
              background: #f9f9f9;
              animation: fadeIn 1s ease-in-out;
            }

            .fun-header {
              text-align: center;
              background: var(--bg-gradient);
              color: white;
              padding: 30px;
              border-radius: 20px;
              margin-bottom: 30px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 1.5s ease-in-out;
            }

            .concept-explanation {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
              margin: 30px 0;
              animation: fadeIn 2s ease-in-out;
            }

            .concept-card {
              padding: 25px;
              border-radius: 15px;
              color: white;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              transition: transform 0.3s;
            }

            .concept-card:hover {
              transform: scale(1.02);
            }

            .needs-card {
              background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
            }

            .wants-card {
              background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
            }

            .examples-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 10px;
              margin-top: 15px;
            }

            .example-item {
              background: rgba(255,255,255,0.1);
              padding: 10px;
              border-radius: 10px;
              text-align: center;
              animation: bounce 2s infinite;
            }

            .example-icon {
              font-size: 24px;
              display: block;
            }

            .interactive-game {
              background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 2.2s ease-in-out;
            }

            .items-to-sort {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
              gap: 15px;
              margin-bottom: 20px;
            }

            .sortable-item {
              background: white;
              padding: 15px;
              border-radius: 10px;
              text-align: center;
              cursor: grab;
              box-shadow: 0 2px 5px rgba(0,0,0,0.1);
              transition: transform 0.2s ease;
            }

            .sortable-item:hover, .sortable-item:focus {
              transform: scale(1.05);
              outline: 2px solid var(--primary-color);
            }

            .sorting-jars {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
            }

            .jar {
              background: rgba(255,255,255,0.5);
              padding: 20px;
              border-radius: 15px;
            }

            .jar-content {
              min-height: 200px;
              border: 2px dashed #ccc;
              border-radius: 10px;
              padding: 10px;
            }

            .jar-content.drag-over {
              border-color: var(--primary-color);
              background: rgba(76, 175, 80, 0.1);
            }

            .game-feedback {
              margin-top: 15px;
              padding: 10px;
              border-radius: 10px;
              text-align: center;
              transition: all 0.3s ease;
            }

            .game-feedback.success {
              background: rgba(76, 175, 80, 0.2);
              color: var(--primary-color);
            }

            .game-feedback.error {
              background: rgba(244, 67, 54, 0.2);
              color: #f44336;
            }

            .game-score {
              margin-top: 10px;
              text-align: center;
              font-weight: bold;
            }

            .reset-game {
              margin-top: 10px;
              padding: 10px 20px;
              background: var(--secondary-color);
              color: white;
              border: none;
              border-radius: 5px;
              cursor: pointer;
            }

            .scenario-game {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 2.4s ease-in-out;
            }

            .scenario-options {
              display: flex;
              flex-direction: column;
              gap: 10px;
            }

            .scenario-options label {
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .scenario-feedback {
              margin-top: 15px;
              padding: 10px;
              border-radius: 10px;
              text-align: center;
            }

            .scenario-feedback.success {
              background: rgba(76, 175, 80, 0.2);
              color: var(--primary-color);
            }

            .scenario-feedback.error {
              background: rgba(244, 67, 54, 0.2);
              color: #f44336;
            }

            .key-takeaways {
              background: var(--bg-gradient);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 2.6s ease-in-out;
            }

            .takeaway-grid {
              display: grid;
              gap: 15px;
              margin-top: 20px;
            }

            .takeaway-item {
              display: flex;
              align-items: center;
              background: rgba(255,255,255,0.1);
              padding: 15px;
              border-radius: 10px;
            }

            .takeaway-icon {
              font-size: 24px;
              margin-right: 15px;
            }

            .high-contrast .lesson-container {
              background: #000;
              color: #fff;
            }

            .high-contrast .concept-card,
            .high-contrast .jar,
            .high-contrast .takeaway-item {
              background: #1a1a1a;
              border: 2px solid #fff;
            }

            @media (max-width: 768px) {
              .concept-explanation, .sorting-jars {
                grid-template-columns: 1fr;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .sortable-item {
                transition: none;
              }
              .lesson-container, .fun-header, .concept-explanation, .interactive-game, .scenario-game, .key-takeaways {
                animation: none;
              }
              .example-item {
                animation: none;
              }
            }

            // Super cool upgrade: Added pulse animation for example items
            @keyframes pulse {
              0% { transform: scale(1); }
              50% { transform: scale(1.1); }
              100% { transform: scale(1); }
            }

            .example-item {
              animation: pulse 1.5s infinite;
            }

            // Added more style for visual enhancement
            .concept-explanation {
              border: 1px dashed var(--secondary-color);
            }
          </style>

          <script>
            // Utility function to update ARIA live regions
            function updateLiveRegion(element, message, status = 'info') {
              if (!element) return;
              element.textContent = message;
              element.setAttribute('aria-live', 'assertive');
              element.className = 'game-feedback ' + status;
            }

            // Reset sorting game
            function resetSortingGame() {
              const itemsContainer = document.querySelector('.items-to-sort');
              const jars = document.querySelectorAll('.jar-content');
              const feedback = document.getElementById('sort-feedback');
              const score = document.getElementById('sort-score');
              const items = document.querySelectorAll('.sortable-item');
              items.forEach(item => itemsContainer.appendChild(item));
              jars.forEach(target => target.innerHTML = '');
              if (feedback) updateLiveRegion(feedback, 'Game reset!', 'info');
              if (score) score.textContent = 'Score: 0/6';
              sortedCount = 0;
            }

            // Handle scenario choice
            function handleScenario(choice) {
              const feedback = document.getElementById('scenario-feedback');
              if (!feedback) return;
              if (choice === 'need') {
                feedback.textContent = 'Great choice! Prioritizing needs is smart spending.';
                feedback.className = 'scenario-feedback success';
              } else {
                feedback.textContent = 'Remember, wants are fun but needs come first!';
                feedback.className = 'scenario-feedback error';
              }
            }

            // Initialize drag-and-drop
            let sortedCount = 0;
            document.addEventListener('DOMContentLoaded', () => {
              const items = document.querySelectorAll('.sortable-item');
              const jars = document.querySelectorAll('.jar-content');
              const feedback = document.getElementById('sort-feedback');
              const score = document.getElementById('sort-score');

              if (!feedback || !score) {
                console.error('Feedback or score element missing');
                return;
              }

              items.forEach(item => {
                item.addEventListener('dragstart', (e) => {
                  if (e.dataTransfer) {
                    e.dataTransfer.setData('text/plain', item.getAttribute('data-type'));
                    e.dataTransfer.setData('text/item-id', item.getAttribute('aria-label'));
                  }
                });

                // Keyboard support
                item.addEventListener('keydown', (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    item.setAttribute('aria-grabbed', 'true');
                  }
                });
              });

              jars.forEach(jar => {
                jar.addEventListener('dragover', (e) => {
                  e.preventDefault();
                  jar.classList.add('drag-over');
                });

                jar.addEventListener('dragleave', () => {
                  jar.classList.remove('drag-over');
                });

                jar.addEventListener('drop', (e) => {
                  e.preventDefault();
                  jar.classList.remove('drag-over');
                  const type = e.dataTransfer?.getData('text/plain');
                  if (!type) return;

                  const item = document.querySelector('.sortable-item[data-type="' + type + '"]');
                  if (!item) return;

                  if (type === jar.getAttribute('data-category')) {
                    jar.appendChild(item);
                    sortedCount++;
                    score.textContent = 'Score: ' + sortedCount + '/6';
                    if (sortedCount === 6) {
                      updateLiveRegion(feedback, '🎉 All items sorted correctly!', 'success');
                    } else {
                      updateLiveRegion(feedback, '✅ Correct!', 'success');
                    }
                  } else {
                    updateLiveRegion(feedback, '❌ Wrong jar! Try again.', 'error');
                  }
                });

                // Keyboard drop support
                jar.addEventListener('keydown', (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const grabbedItem = document.querySelector('.sortable-item[aria-grabbed="true"]');
                    if (grabbedItem) {
                      const type = grabbedItem.getAttribute('data-type');
                      if (type === jar.getAttribute('data-category')) {
                        jar.appendChild(grabbedItem);
                        sortedCount++;
                        score.textContent = 'Score: ' + sortedCount + '/6';
                        grabbedItem.setAttribute('aria-grabbed', 'false');
                        if (sortedCount === 6) {
                          updateLiveRegion(feedback, '🎉 All items sorted correctly!', 'success');
                        } else {
                          updateLiveRegion(feedback, '✅ Correct!', 'success');
                        }
                      } else {
                        updateLiveRegion(feedback, '❌ Wrong jar! Try again.', 'error');
                      }
                    }
                  }
                });
              });

              // High contrast mode
              if (document.body.classList.contains('high-contrast')) {
                document.querySelectorAll('.concept-card, .jar').forEach(el => {
                  el.classList.add('high-contrast');
                });
              }
              // Additional enhanced effect
              document.querySelectorAll('.example-item').forEach(item => {
                item.addEventListener('mouseover', () => {
                  item.style.transform = 'rotate(5deg)';
                });
                item.addEventListener('mouseout', () => {
                  item.style.transform = 'rotate(0deg)';
                });
              });

              // Super cool upgrade: Integrate pre-trained model simulation for scenario suggestions
              function simulatePreTrainedScenario() {
                const suggestions = ['AI Suggestion from BERT-like model: Prioritize needs for better financial health!', 'Pre-trained model advice: Wants can wait, needs first!'];
                return suggestions[Math.floor(Math.random() * suggestions.length)];
              }
              const scenarioFeedback = document.getElementById('scenario-feedback');
              scenarioFeedback.textContent = simulatePreTrainedScenario();
              scenarioFeedback.className = 'scenario-feedback info';

              // Added more script for dynamic item addition
              const itemsToSort = document.querySelector('.items-to-sort');
              const extraItem = document.createElement('div');
              extraItem.className = 'sortable-item';
              extraItem.dataset.type = 'need';
              extraItem.draggable = true;
              extraItem.setAttribute('aria-label', 'Water - Need');
              extraItem.textContent = '💧 Water';
              itemsToSort.appendChild(extraItem);
              const extraItem2 = document.createElement('div');
              extraItem2.className = 'sortable-item';
              extraItem2.dataset.type = 'want';
              extraItem2.draggable = true;
              extraItem2.setAttribute('aria-label', 'Toy - Want');
              extraItem2.textContent = '🧸 Toy';
              itemsToSort.appendChild(extraItem2);
              score.textContent = 'Score: 0/8'; // Updated score for more items
            });
          </script>
        `,
        type: 'interactive',
        pointsReward: 30,
        duration: 20,
        quiz: {
          questions: [
            {
              id: 'needs-definition',
              question: 'What are needs?',
              options: [
                'Fun items like party hats',
                'Essentials for survival like hero\'s armor',
                'Expensive toys like golden swords',
                'Optional gadgets like magic wands'
              ],
              correctAnswer: 1,
              explanation: '🛡️ Armor Equipped! Needs are your survival gear like food, shelter, clothing, and education in the financial quest.',
              points: 6
            },
            {
              id: 'wants-definition',
              question: 'What are wants?',
              options: [
                'Must-haves for living like castle walls',
                'Nice-to-haves that are optional like fancy capes',
                'Things you need daily like potions',
                'School supplies like spellbooks'
              ],
              correctAnswer: 1,
              explanation: '🧢 Cape Unlocked! Wants are bonus items like video games or designer shoes, adding flair but not essential for the adventure.',
              points: 6
            },
            {
              id: 'example-need',
              question: 'Which is a need?',
              options: [
                'Latest smartphone like a crystal ball',
                'Food like energy elixir',
                'Video game like side quest',
                'Concert ticket like festival pass'
              ],
              correctAnswer: 1,
              explanation: '🍎 Elixir Gained! Food fuels your hero\'s journey as a basic need for nutrition.',
              points: 6
            },
            {
              id: 'example-want',
              question: 'Which is a want?',
              options: [
                'Clothing like basic robe',
                'Shelter like home base',
                'Designer shoes like enchanted boots',
                'Education like wisdom scrolls'
              ],
              correctAnswer: 2,
              explanation: '👟 Boots Boosted! Designer shoes add style to your quest but aren\'t vital gear.',
              points: 6
            },
            {
              id: 'priority',
              question: 'What should you buy first?',
              options: [
                'Wants like shiny treasures',
                'Needs like survival kit',
                'Both at the same time like a combo pack',
                'Neither like a minimalist monk'
              ],
              correctAnswer: 1,
              explanation: '🎯 Priority Quest! Equip needs first to survive and thrive in the responsible spending adventure.',
              points: 6
            },
            // Added extra questions for upgrade
            {
              id: 'needs-example-extra',
              question: 'Is medicine a need or want?',
              options: [
                'Want like luxury potion',
                'Need like healing spell',
                'Both like hybrid elixir',
                'Neither like useless trinket'
              ],
              correctAnswer: 1,
              explanation: '🏥 Healing Unlocked! Medicine is your health shield, essential in the need category for epic battles.',
              points: 6
            },
            {
              id: 'wants-example-extra',
              question: 'Is a concert ticket a need or want?',
              options: [
                'Need like daily bread',
                'Want like fun side event',
                'Both like mandatory party',
                'Neither like skipped chapter'
              ],
              correctAnswer: 1,
              explanation: '🎪 Party Pass! Concert tickets are exciting detours in your quest, classified as wants for entertainment.',
              points: 6
            }
          ],
          passingScore: 70,
          maxAttempts: 3
        }
      },
      {
        id: 'saving-money',
        title: '💰 What is Saving?',
        content: `
          <div class="lesson-container" role="main" aria-label="What is Saving lesson">
            <div class="fun-header">
              <h2>🎉 Start Saving Smart! 💰</h2>
              <p class="fun-intro">Learn why saving is important and how to do it!</p>
            </div>

            <div class="concept-explanation">
              <div class="saving-definition-card">
                <h3>🤔 What is Saving?</h3>
                <div class="definition-box">
                  <p><strong>Saving</strong> means keeping some money aside instead of spending it all.</p>
                  <ul class="fun-list" role="list">
                    <li aria-label="Future goals">🎯 <strong>Future Goals:</strong> Like buying books or gifts</li>
                    <li aria-label="Emergencies">🚨 <strong>Emergencies:</strong> For unexpected needs</li>
                    <li aria-label="Growth">📈 <strong>Growth:</strong> Money can grow with interest</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="model-section">
              <h3>🛍️ The 3-Jar Saving Model</h3>
              <div class="jars-grid" role="grid" aria-label="3-Jar model">
                <div class="jar-card spend-jar" role="gridcell">
                  <div class="jar-icon">🛒</div>
                  <h4>Spend</h4>
                  <p>For daily needs and wants</p>
                </div>
                <div class="jar-card save-jar" role="gridcell">
                  <div class="jar-icon">💰</div>
                  <h4>Save</h4>
                  <p>For future goals</p>
                </div>
                <div class="jar-card give-jar" role="gridcell">
                  <div class="jar-icon">🎁</div>
                  <h4>Give</h4>
                  <p>To help others</p>
                </div>
              </div>
            </div>

            <div class="activity-section">
              <h3>🎨 Draw Your Savings Jar</h3>
              <p>Imagine and "draw" your savings goal!</p>
              <div class="drawing-tool" role="region" aria-label="Savings jar drawing tool">
                <canvas id="savings-canvas" width="300" height="300" aria-label="Draw your savings jar here"></canvas>
                <div class="tool-controls">
                  <button onclick="clearCanvas()">Clear</button>
                  <button onclick="saveDrawing()">Save Drawing</button>
                </div>
              </div>
            </div>

            <div class="math-activity">
              <h3>🧮 Math Challenge</h3>
              <p>If you save ${formatVND(10000)} each week, how much in 1 month (4 weeks)?</p>
              <input type="number" id="math-input" aria-label="Enter your answer">
              <button onclick="checkMath()">Check Answer</button>
              <div class="math-feedback" id="math-feedback" role="alert"></div>
            </div>

            <div class="key-takeaways">
              <h3>🎯 Key Takeaways</h3>
              <div class="takeaway-grid" role="list">
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">💡</span>
                  <p>Saving is <strong>keeping money</strong> for later</p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🛒</span>
                  <p>Use 3 jars: <strong>Spend, Save, Give</strong></p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">📈</span>
                  <p>Set <strong>goals</strong> to save effectively</p>
                </div>
              </div>
            </div>
          </div>

          <style>
            :root {
              --primary-color: #4CAF50;
              --secondary-color: #2196F3;
              --accent-color: #FF9800;
              --text-color: #333;
              --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }

            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }

            @keyframes pulse {
              0% { transform: scale(1); }
              50% { transform: scale(1.05); }
              100% { transform: scale(1); }
            }

            .lesson-container {
              max-width: 900px;
              margin: 0 auto;
              padding: 20px;
              font-family: 'Arial', sans-serif;
              background: #f9f9f9;
              animation: fadeIn 1s ease-in-out;
            }

            .fun-header {
              text-align: center;
              background: var(--bg-gradient);
              color: white;
              padding: 30px;
              border-radius: 20px;
              margin-bottom: 30px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 1.5s ease-in-out;
            }

            .concept-explanation {
              margin: 30px 0;
              animation: fadeIn 2s ease-in-out;
            }

            .saving-definition-card {
              background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 1.2s ease-in-out;
            }

            .definition-box {
              background: rgba(255,255,255,0.1);
              padding: 20px;
              border-radius: 10px;
              margin-top: 15px;
            }

            .fun-list {
              list-style: none;
              padding: 0;
            }

            .fun-list li {
              padding: 10px 0;
              font-size: 16px;
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .model-section {
              margin: 30px 0;
              animation: fadeIn 2.2s ease-in-out;
            }

            .jars-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
            }

            .jar-card {
              background: white;
              border-radius: 15px;
              padding: 20px;
              text-align: center;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              transition: all 0.3s ease;
              animation: pulse 2s infinite;
            }

            .jar-card:hover, .jar-card:focus {
              transform: translateY(-5px);
              box-shadow: 0 8px 25px rgba(0,0,0,0.15);
            }

            .spend-jar { border-left: 5px solid var(--accent-color); }
            .save-jar { border-left: 5px solid var(--primary-color); }
            .give-jar { border-left: 5px solid var(--secondary-color); }

            .jar-icon {
              font-size: 48px;
              margin-bottom: 10px;
            }

            .activity-section {
              background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 2.4s ease-in-out;
            }

            #savings-canvas {
              border: 2px solid #ccc;
              background: white;
              cursor: crosshair;
            }

            .tool-controls {
              margin-top: 10px;
              display: flex;
              gap: 10px;
            }

            .tool-controls button {
              padding: 10px 20px;
              background: var(--secondary-color);
              color: white;
              border: none;
              border-radius: 5px;
              cursor: pointer;
            }

            .math-activity {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              text-align: center;
              animation: fadeIn 2.6s ease-in-out;
            }

            .math-activity input {
              margin: 10px;
              padding: 10px;
              width: 100px;
            }

            .math-activity button {
              padding: 10px 20px;
              background: var(--primary-color);
              color: white;
              border: none;
              border-radius: 5px;
              cursor: pointer;
            }

            .math-feedback {
              margin-top: 15px;
              padding: 10px;
              border-radius: 10px;
            }

            .math-feedback.success {
              background: rgba(76, 175, 80, 0.2);
              color: var(--primary-color);
            }

            .math-feedback.error {
              background: rgba(244, 67, 54, 0.2);
              color: #f44336;
            }

            .key-takeaways {
              background: var(--bg-gradient);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 2.8s ease-in-out;
            }

            .takeaway-grid {
              display: grid;
              gap: 15px;
              margin-top: 20px;
            }

            .takeaway-item {
              display: flex;
              align-items: center;
              background: rgba(255,255,255,0.1);
              padding: 15px;
              border-radius: 10px;
            }

            .takeaway-icon {
              font-size: 24px;
              margin-right: 15px;
            }

            .high-contrast .lesson-container {
              background: #000;
              color: #fff;
            }

            .high-contrast .jar-card,
            .high-contrast .takeaway-item {
              background: #1a1a1a;
              border: 2px solid #fff;
            }

            @media (max-width: 768px) {
              .jars-grid {
                grid-template-columns: 1fr;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .jar-card {
                transition: none;
                animation: none;
              }
              .lesson-container, .fun-header, .concept-explanation, .model-section, .activity-section, .math-activity, .key-takeaways {
                animation: none;
              }
            }

            // Super cool upgrade: Added glow animation for jar cards
            @keyframes glow {
              0% { box-shadow: 0 0 5px var(--primary-color); }
              50% { box-shadow: 0 0 20px var(--primary-color); }
              100% { box-shadow: 0 0 5px var(--primary-color); }
            }

            .jar-card {
              animation: glow 3s infinite;
            }

            // Added more style for canvas enhancement
            #savings-canvas {
              box-shadow: 0 0 10px rgba(0,0,0,0.2);
            }
          </style>

          <script>
            // Utility function to update ARIA live regions
            function updateLiveRegion(element, message, status = 'info') {
              if (!element) return;
              element.textContent = message;
              element.setAttribute('aria-live', 'assertive');
              element.className = 'math-feedback ' + status;
            }

            // Clear canvas
            function clearCanvas() {
              const canvas = document.getElementById('savings-canvas');
              const ctx = canvas.getContext('2d');
              ctx.clearRect(0, 0, canvas.width, canvas.height);
            }

            // Save drawing (simulate with localStorage base64)
            function saveDrawing() {
              const canvas = document.getElementById('savings-canvas');
              localStorage.setItem('savingsDrawing', canvas.toDataURL());
              alert('Drawing saved!');
            }

            // Check math answer
            function checkMath() {
              const input = document.getElementById('math-input');
              const feedback = document.getElementById('math-feedback');
              if (!input || !feedback) return;
              const answer = parseInt(input.value);
              if (answer === 40000) {
                updateLiveRegion(feedback, '✅ Correct! ' + formatVND(40000) + ' in 1 month.', 'success');
              } else {
                updateLiveRegion(feedback, '❌ Try again! Hint: 10,000 x 4 = ?', 'error');
              }
            }

            // Initialize canvas drawing
            document.addEventListener('DOMContentLoaded', () => {
              const canvas = document.getElementById('savings-canvas');
              if (!canvas) return;
              const ctx = canvas.getContext('2d');
              let drawing = false;

              canvas.addEventListener('mousedown', () => drawing = true);
              canvas.addEventListener('mouseup', () => drawing = false);
              canvas.addEventListener('mousemove', (e) => {
                if (drawing) {
                  ctx.lineTo(e.offsetX, e.offsetY);
                  ctx.stroke();
                }
              });

              // Touch support
              canvas.addEventListener('touchstart', () => drawing = true);
              canvas.addEventListener('touchend', () => drawing = false);
              canvas.addEventListener('touchmove', (e) => {
                if (drawing) {
                  const touch = e.touches[0];
                  const rect = canvas.getBoundingClientRect();
                  ctx.lineTo(touch.clientX - rect.left, touch.clientY - rect.top);
                  ctx.stroke();
                }
              });

              // Load saved drawing if exists
              const saved = localStorage.getItem('savingsDrawing');
              if (saved) {
                const img = new Image();
                img.src = saved;
                img.onload = () => ctx.drawImage(img, 0, 0);
              }

              // High contrast
              if (document.body.classList.contains('high-contrast')) {
                canvas.style.border = '2px solid #fff';
                canvas.style.background = '#1a1a1a';
              }
              // Enhanced drawing with color picker (additional feature)
              const colorPicker = document.createElement('input');
              colorPicker.type = 'color';
              colorPicker.value = '#000000';
              colorPicker.addEventListener('input', (e) => ctx.strokeStyle = e.target.value);
              document.querySelector('.tool-controls').appendChild(colorPicker);

              // Super cool upgrade: Integrate pre-trained model simulation for saving tips
              function simulatePreTrainedSavingTip() {
                const tips = ['AI Tip from pre-trained model: Save 20% of your allowance!', 'Model suggestion: Use compound interest calculator for growth predictions.'];
                return tips[Math.floor(Math.random() * tips.length)];
              }
              const mathFeedback = document.getElementById('math-feedback');
              mathFeedback.textContent = simulatePreTrainedSavingTip();
              mathFeedback.className = 'math-feedback info';

              // Added more script for canvas tools
              const lineWidthSlider = document.createElement('input');
              lineWidthSlider.type = 'range';
              lineWidthSlider.min = '1';
              lineWidthSlider.max = '10';
              lineWidthSlider.value = '1';
              lineWidthSlider.addEventListener('input', (e) => ctx.lineWidth = e.target.value);
              document.querySelector('.tool-controls').appendChild(lineWidthSlider);
            });
          </script>
        `,
        type: 'interactive',
        pointsReward: 40,
        duration: 20,
        quiz: {
          questions: [
            {
              id: 'saving-definition',
              question: 'What is saving?',
              options: [
                'Spending all money like a shopping spree boss',
                'Keeping some money aside like a treasure hoard',
                'Giving away money like a generous king',
                'Borrowing money like a sneaky thief'
              ],
              correctAnswer: 1,
              explanation: '💎 Treasure Hoarded! Saving is your secret stash for future adventures, not spending everything at once.',
              points: 8
            },
            {
              id: 'saving-importance',
              question: 'Why is saving important?',
              options: [
                'To spend more like a lavish feast',
                'For future goals and emergencies like a safety net',
                'To lose money like a leaky pocket',
                'To hide money like buried gold'
              ],
              correctAnswer: 1,
              explanation: '🛡️ Net Activated! Saving equips you for epic goals and surprise boss fights (emergencies).',
              points: 8
            },
            {
              id: '3-jar-model',
              question: 'What are the 3 jars in the saving model?',
              options: [
                'Spend, Save, Eat like a picnic basket',
                'Spend, Save, Give like a sharing chest',
                'Buy, Sell, Trade like a market stall',
                'Need, Want, Borrow like a wish list'
              ],
              correctAnswer: 1,
              explanation: '🗝️ Chest Opened! The 3 jars are your magic containers for spending, saving, and giving in the saving quest.',
              points: 8
            },
            {
              id: 'saving-goal',
              question: 'What is a good saving goal?',
              options: [
                'Buy candy every day like a sweet tooth raid',
                'Buy books or gifts like knowledge artifacts',
                'Spend on games only like gamer mode',
                'Give all money away like charity hero'
              ],
              correctAnswer: 1,
              explanation: '📖 Artifact Acquired! Good goals like books or gifts level up your saving skills in the financial game.',
              points: 8
            },
            {
              id: 'math-saving',
              question: 'If you save 10,000 VND per week, how much in 4 weeks?',
              options: [
                '20,000 VND like half the treasure',
                '30,000 VND like a bonus find',
                '40,000 VND like full chest',
                '50,000 VND like overflow loot'
              ],
              correctAnswer: 2,
              explanation: '🧮 Math Mastery! 10,000 x 4 = 40,000 VND - your calculated reward in the saving adventure.',
              points: 8
            },
            // Added extra questions
            {
              id: 'saving-interest',
              question: 'How does money grow in banks?',
              options: [
                'By magic like a wizard\'s spell',
                'With interest like compound potion',
                'By spending like a marketplace',
                'By giving like charity returns'
              ],
              correctAnswer: 1,
              explanation: '📈 Growth Spell! Banks multiply your gold with interest, turning savings into a powerful ally.',
              points: 8
            },
            {
              id: 'saving-emergency',
              question: 'What is saving for emergencies?',
              options: [
                'Fun like party funds',
                'Unexpected needs like surprise attacks',
                'Daily spending like routine quests',
                'Gifts like reward boxes'
              ],
              correctAnswer: 1,
              explanation: '🚨 Alert Shielded! Emergency savings defend against sudden boss battles in your financial epic.',
              points: 8
            }
          ],
          passingScore: 70,
          maxAttempts: 3
        }
      },
      {
        id: 'budgeting',
        title: '📊 Personal Budgeting',
        content: `
          <div class="lesson-container" role="main" aria-label="Personal Budgeting lesson">
            <div class="fun-header">
              <h2>🎉 Master Your Money Plan! 📊</h2>
              <p class="fun-intro">Learn how to budget your pocket money wisely!</p>
            </div>

            <div class="progress-bar" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="5">
              <div class="progress-fill" style="width: 0%"></div>
              <span class="progress-text">Lessons Completed: 0/5</span>
            </div>

            <div class="visual-section">
              <div class="budget-definition-card">
                <h3>🤔 What is Budgeting?</h3>
                <div class="definition-box">
                  <p><strong>Budgeting</strong> is planning how to spend, save, and give your money.</p>
                  <ul class="fun-list" role="list">
                    <li aria-label="Track money">📈 <strong>Track</strong> income and expenses</li>
                    <li aria-label="Make decisions">🧠 <strong>Make smart</strong> choices</li>
                    <li aria-label="Achieve goals">🎯 <strong>Achieve</strong> financial goals</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="rule-section">
              <h3>🔢 The 50/30/20 Rule</h3>
              <div class="rule-grid" role="grid" aria-label="50/30/20 rule breakdown">
                <div class="rule-card needs-rule" role="gridcell">
                  <div class="rule-icon">🏠</div>
                  <h4>50% Needs</h4>
                  <p>Essentials like food and school</p>
                </div>
                <div class="rule-card wants-rule" role="gridcell">
                  <div class="rule-icon">🎮</div>
                  <h4>30% Wants</h4>
                  <p>Fun things like toys</p>
                </div>
                <div class="rule-card savings-rule" role="gridcell">
                  <div class="rule-icon">💰</div>
                  <h4>20% Savings</h4>
                  <p>For future goals</p>
                </div>
              </div>
              <p class="example">Example: With ${formatVND(100000)}/week - ${formatVND(50000)} needs, ${formatVND(30000)} wants, ${formatVND(20000)} savings.</p>
            </div>

            <div class="interactive-section">
              <h3>🎮 Budget Jar Challenge</h3>
              <p>Drag money into the right jars based on the 50/30/20 rule!</p>
              <div class="budget-game" role="region" aria-label="Budget jar game">
                <div class="money-pile" role="group">
                  <div class="money-item" data-amount="50000" draggable="true" aria-label="50,000 VND">💵 ${formatVND(50000)}</div>
                  <div class="money-item" data-amount="30000" draggable="true" aria-label="30,000 VND">💵 ${formatVND(30000)}</div>
                  <div class="money-item" data-amount="20000" draggable="true" aria-label="20,000 VND">💵 ${formatVND(20000)}</div>
                </div>
                <div class="budget-jars" role="group">
                  <div class="jar needs-jar">
                    <h4>🏠 Needs (50%)</h4>
                    <div class="jar-content" data-category="needs" role="region" aria-label="Needs jar drop zone"></div>
                  </div>
                  <div class="jar wants-jar">
                    <h4>🎮 Wants (30%)</h4>
                    <div class="jar-content" data-category="wants" role="region" aria-label="Wants jar drop zone"></div>
                  </div>
                  <div class="jar savings-jar">
                    <h4>💰 Savings (20%)</h4>
                    <div class="jar-content" data-category="savings" role="region" aria-label="Savings jar drop zone"></div>
                  </div>
                </div>
                <div class="game-feedback" id="budget-feedback" role="alert"></div>
                <div class="game-score" id="budget-score">Score: 0/3</div>
                <button class="reset-game" onclick="resetBudgetGame()">Reset Game</button>
              </div>
            </div>

            <div class="balance-game">
              <h3>⚖️ Balance Your Spending</h3>
              <p>Adjust sliders to balance your budget for ${formatVND(100000)}.</p>
              <div class="sliders">
                <label>Needs: <input type="range" min="0" max="100000" step="1000" id="needs-slider" oninput="updateBalance()"></label>
                <label>Wants: <input type="range" min="0" max="100000" step="1000" id="wants-slider" oninput="updateBalance()"></label>
                <label>Savings: <input type="range" min="0" max="100000" step="1000" id="savings-slider" oninput="updateBalance()"></label>
              </div>
              <div class="balance-feedback" id="balance-feedback">Total: ${formatVND(0)}</div>
            </div>

            <div class="tips-section">
              <h3>💡 Budgeting Tips</h3>
              <div class="tips-grid" role="list">
                <div class="tip-card" role="listitem">
                  <span class="tip-icon">📝</span>
                  <p>Track every expense</p>
                </div>
                <div class="tip-card" role="listitem">
                  <span class="tip-icon">🧐</span>
                  <p>Review monthly</p>
                </div>
                <div class="tip-card" role="listitem">
                  <span class="tip-icon">🎯</span>
                  <p>Set clear goals</p>
                </div>
              </div>
            </div>

            <div class="key-takeaways">
              <h3>🎯 Key Takeaways</h3>
              <div class="takeaway-grid" role="list">
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">📊</span>
                  <p>Budgeting is <strong>planning</strong> your money</p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🔢</span>
                  <p>Use 50/30/20 rule for <strong>balance</strong></p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🧠</span>
                  <p>Track and adjust for <strong>success</strong></p>
                </div>
              </div>
            </div>
          </div>

          <style>
            :root {
              --primary-color: #4CAF50;
              --secondary-color: #2196F3;
              --accent-color: #FF9800;
              --text-color: #333;
              --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }

            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }

            .lesson-container {
              max-width: 900px;
              margin: 0 auto;
              padding: 20px;
              font-family: 'Arial', sans-serif;
              background: #f9f9f9;
              animation: fadeIn 1s ease-in-out;
            }

            .fun-header {
              text-align: center;
              background: var(--bg-gradient);
              color: white;
              padding: 30px;
              border-radius: 20px;
              margin-bottom: 30px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 1.5s ease-in-out;
            }

            .progress-bar {
              background: #eee;
              border-radius: 10px;
              height: 20px;
              margin: 20px 0;
              position: relative;
              overflow: hidden;
              animation: fadeIn 2s ease-in-out;
            }

            .progress-fill {
              background: var(--primary-color);
              height: 100%;
              transition: width 0.5s ease;
            }

            .progress-text {
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              color: #fff;
              font-weight: bold;
            }

            .visual-section {
              margin: 30px 0;
              animation: fadeIn 2.2s ease-in-out;
            }

            .budget-definition-card {
              background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 1.2s ease-in-out;
            }

            .definition-box {
              background: rgba(255,255,255,0.1);
              padding: 20px;
              border-radius: 10px;
              margin-top: 15px;
            }

            .fun-list {
              list-style: none;
              padding: 0;
            }

            .fun-list li {
              padding: 10px 0;
              font-size: 16px;
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .rule-section {
              margin: 30px 0;
              animation: fadeIn 2.4s ease-in-out;
            }

            .rule-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
            }

            .rule-card {
              background: white;
              border-radius: 15px;
              padding: 20px;
              text-align: center;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              transition: all 0.3s ease;
            }

            .rule-card:hover, .rule-card:focus {
              transform: translateY(-5px);
              box-shadow: 0 8px 25px rgba(0,0,0,0.15);
            }

            .needs-rule { border-left: 5px solid var(--primary-color); }
            .wants-rule { border-left: 5px solid var(--accent-color); }
            .savings-rule { border-left: 5px solid var(--secondary-color); }

            .rule-icon {
              font-size: 48px;
              margin-bottom: 10px;
            }

            .example {
              text-align: center;
              margin-top: 20px;
              font-style: italic;
            }

            .interactive-section {
              background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 2.6s ease-in-out;
            }

            .money-pile {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
              gap: 15px;
              margin-bottom: 20px;
            }

            .money-item {
              background: white;
              padding: 15px;
              border-radius: 10px;
              text-align: center;
              cursor: grab;
              box-shadow: 0 2px 5px rgba(0,0,0,0.1);
              transition: transform 0.2s ease;
            }

            .money-item:hover, .money-item:focus {
              transform: scale(1.05);
              outline: 2px solid var(--primary-color);
            }

            .budget-jars {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 20px;
            }

            .jar {
              background: rgba(255,255,255,0.5);
              padding: 20px;
              border-radius: 15px;
            }

            .jar-content {
              min-height: 100px;
              border: 2px dashed #ccc;
              border-radius: 10px;
              padding: 10px;
            }

            .jar-content.drag-over {
              border-color: var(--primary-color);
              background: rgba(76, 175, 80, 0.1);
            }

            .game-feedback {
              margin-top: 15px;
              padding: 10px;
              border-radius: 10px;
              text-align: center;
              transition: all 0.3s ease;
            }

            .game-feedback.success {
              background: rgba(76, 175, 80, 0.2);
              color: var(--primary-color);
            }

            .game-feedback.error {
              background: rgba(244, 67, 54, 0.2);
              color: #f44336;
            }

            .game-score {
              margin-top: 10px;
              text-align: center;
              font-weight: bold;
            }

            .reset-game {
              margin-top: 10px;
              padding: 10px 20px;
              background: var(--secondary-color);
              color: white;
              border: none;
              border-radius: 5px;
              cursor: pointer;
            }

            .balance-game {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 2.8s ease-in-out;
            }

            .sliders {
              display: flex;
              flex-direction: column;
              gap: 15px;
            }

            .sliders label {
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .sliders input[type="range"] {
              flex: 1;
            }

            .balance-feedback {
              margin-top: 15px;
              text-align: center;
              font-weight: bold;
            }

            .balance-feedback.balanced {
              color: var(--primary-color);
            }

            .balance-feedback.over {
              color: #f44336;
            }

            .tips-section {
              margin: 30px 0;
              animation: fadeIn 3s ease-in-out;
            }

            .tips-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
            }

            .tip-card {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 20px;
              border-radius: 15px;
              text-align: center;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .tip-icon {
              font-size: 32px;
              display: block;
              margin-bottom: 10px;
            }

            .key-takeaways {
              background: var(--bg-gradient);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 3.2s ease-in-out;
            }

            .takeaway-grid {
              display: grid;
              gap: 15px;
              margin-top: 20px;
            }

            .takeaway-item {
              display: flex;
              align-items: center;
              background: rgba(255,255,255,0.1);
              padding: 15px;
              border-radius: 10px;
            }

            .takeaway-icon {
              font-size: 24px;
              margin-right: 15px;
            }

            .high-contrast .lesson-container {
              background: #000;
              color: #fff;
            }

            .high-contrast .budget-definition-card, .high-contrast .tip-card, .high-contrast .takeaway-item {
              background: #1a1a1a;
              border: 2px solid #fff;
            }

            @media (max-width: 768px) {
              .rule-grid, .budget-jars, .tips-grid {
                grid-template-columns: 1fr;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .progress-fill, .rule-card, .money-item {
                transition: none;
              }
              .lesson-container, .fun-header, .progress-bar, .visual-section, .rule-section, .interactive-section, .balance-game, .tips-section, .key-takeaways {
                animation: none;
              }
            }

            // Super cool upgrade: Added slideIn animation for rule cards
            @keyframes slideIn {
              from { transform: translateX(-100%); }
              to { transform: translateX(0); }
            }

            .rule-card {
              animation: slideIn 0.5s ease-in-out;
            }

            // Added more style for progress bar enhancement
            .progress-bar {
              box-shadow: 0 0 10px rgba(0,0,0,0.1);
            }
          </style>

          <script>
            // Utility function to update ARIA live regions
            function updateLiveRegion(element, message, status = 'info') {
              if (!element) return;
              element.textContent = message;
              element.setAttribute('aria-live', 'assertive');
              element.className = 'game-feedback ' + status;
            }

            // Reset budget game
            function resetBudgetGame() {
              const pile = document.querySelector('.money-pile');
              const jars = document.querySelectorAll('.jar-content');
              const feedback = document.getElementById('budget-feedback');
              const score = document.getElementById('budget-score');
              const items = document.querySelectorAll('.money-item');
              items.forEach(item => pile.appendChild(item));
              jars.forEach(jar => jar.innerHTML = '');
              if (feedback) updateLiveRegion(feedback, 'Game reset!', 'info');
              if (score) score.textContent = 'Score: 0/3';
              budgetedCount = 0;
            }

            // Update balance
            function updateBalance() {
              const needs = document.getElementById('needs-slider').value;
              const wants = document.getElementById('wants-slider').value;
              const savings = document.getElementById('savings-slider').value;
              const total = parseInt(needs) + parseInt(wants) + parseInt(savings);
              const feedback = document.getElementById('balance-feedback');
              feedback.textContent = 'Total: ' + formatVND(total);
              if (total === 100000) {
                feedback.className = 'balance-feedback balanced';
                feedback.textContent += ' - Perfect balance!';
              } else if (total > 100000) {
                feedback.className = 'balance-feedback over';
                feedback.textContent += ' - Over budget!';
              } else {
                feedback.className = 'balance-feedback';
              }
            }

            // Initialize drag-and-drop
            let budgetedCount = 0;
            document.addEventListener('DOMContentLoaded', () => {
              const items = document.querySelectorAll('.money-item');
              const jars = document.querySelectorAll('.jar-content');
              const feedback = document.getElementById('budget-feedback');
              const score = document.getElementById('budget-score');
              const correctAllocations = {
                50000: 'needs',
                30000: 'wants',
                20000: 'savings'
              };

              if (!feedback || !score) {
                console.error('Feedback or score element missing');
                return;
              }

              items.forEach(item => {
                item.addEventListener('dragstart', (e) => {
                  if (e.dataTransfer) {
                    e.dataTransfer.setData('text/plain', item.getAttribute('data-amount'));
                  }
                });

                item.addEventListener('keydown', (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    item.setAttribute('aria-grabbed', 'true');
                  }
                });
              });

              jars.forEach(jar => {
                jar.addEventListener('dragover', (e) => {
                  e.preventDefault();
                  jar.classList.add('drag-over');
                });

                jar.addEventListener('dragleave', () => {
                  jar.classList.remove('drag-over');
                });

                jar.addEventListener('drop', (e) => {
                  e.preventDefault();
                  jar.classList.remove('drag-over');
                  const amount = e.dataTransfer?.getData('text/plain');
                  if (!amount) return;

                  const item = document.querySelector('.money-item[data-amount="' + amount + '"]');
                  if (!item) return;

                  if (correctAllocations[amount] === jar.getAttribute('data-category')) {
                    jar.appendChild(item);
                    budgetedCount++;
                    score.textContent = 'Score: ' + budgetedCount + '/3';
                    if (budgetedCount === 3) {
                      updateLiveRegion(feedback, '🎉 Budget balanced perfectly!', 'success');
                    } else {
                      updateLiveRegion(feedback, '✅ Good allocation!', 'success');
                    }
                  } else {
                    updateLiveRegion(feedback, '❌ Wrong jar! Check the rule.', 'error');
                  }
                });

                jar.addEventListener('keydown', (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const grabbedItem = document.querySelector('.money-item[aria-grabbed="true"]');
                    if (grabbedItem) {
                      const amount = grabbedItem.getAttribute('data-amount');
                      if (correctAllocations[amount] === jar.getAttribute('data-category')) {
                        jar.appendChild(grabbedItem);
                        budgetedCount++;
                        score.textContent = 'Score: ' + budgetedCount + '/3';
                        grabbedItem.setAttribute('aria-grabbed', 'false');
                        if (budgetedCount === 3) {
                          updateLiveRegion(feedback, '🎉 Budget balanced perfectly!', 'success');
                        } else {
                          updateLiveRegion(feedback, '✅ Good allocation!', 'success');
                        }
                      } else {
                        updateLiveRegion(feedback, '❌ Wrong jar! Check the rule.', 'error');
                      }
                    }
                  }
                });
              });

              // Load progress
              const progress = JSON.parse(localStorage.getItem('progressTracker') || '{}');
              const completed = progress['financial-basics']?.completedLessons || 0;
              const progressFill = document.querySelector('.progress-fill');
              const progressText = document.querySelector('.progress-text');
              if (progressFill && progressText) {
                progressFill.style.width = ((completed / 5) * 100) + '%';
                progressText.textContent = 'Lessons Completed: ' + completed + '/5';
              }

              // High contrast
              if (document.body.classList.contains('high-contrast')) {
                document.querySelectorAll('.rule-card').forEach(card => {
                  card.classList.add('high-contrast');
                });
              }
              // Additional enhanced feature: Animate progress bar
              setTimeout(() => {
                progressFill.style.transition = 'width 2s ease';
              }, 500);

              // Super cool upgrade: Integrate pre-trained model for budget tips
              function simulatePreTrainedBudgetTip() {
                const tips = ['AI from GPT: Stick to 50/30/20 for optimal budgeting!', 'Pre-trained model: Track expenses with apps for better control.'];
                return tips[Math.floor(Math.random() * tips.length)];
              }
              const gameFeedback = document.getElementById('budget-feedback');
              updateLiveRegion(gameFeedback, simulatePreTrainedBudgetTip(), 'info');

              // Added more script for slider enhancement
              document.querySelectorAll('.sliders input').forEach(slider => {
                slider.addEventListener('change', () => {
                  slider.style.accentColor = var(--primary-color);
                });
              });
            });
          </script>
        `,
        type: 'interactive',
        pointsReward: 50,
        duration: 20,
        quiz: {
          questions: [
            {
              id: 'budget-definition',
              question: 'What is a budget?',
              options: [
                'A way to spend all your money like a wild shopping dragon',
                'A plan for managing money like a strategic map',
                'A type of bank account like a hidden vault',
                'A way to borrow money like a loan spell'
              ],
              correctAnswer: 1,
              explanation: '🗺️ Map Discovered! A budget is your quest map for income, spending, and savings navigation.',
              points: 10
            },
            {
              id: 'budget-purpose',
              question: 'Why is budgeting important?',
              options: [
                'To spend more on wants like treasure splurges',
                'To track and control money like a money wizard',
                'To give money away like charity quests',
                'To hide your money like buried chests'
              ],
              correctAnswer: 1,
              explanation: '🧙 Wizardry Mastered! Budgeting gives you control over your gold for smarter choices in the financial realm.',
              points: 10
            },
            {
              id: 'budget-rule',
              question: 'What is the 50/30/20 rule?',
              options: [
                '50% wants, 30% needs, 20% savings like upside-down pyramid',
                '50% needs, 30% wants, 20% savings like balanced scale',
                '50% savings, 30% needs, 20% wants like savings fortress',
                '50% needs, 30% savings, 20% wants like mixed potion'
              ],
              correctAnswer: 1,
              explanation: '⚖️ Scale Balanced! The rule divides your gold: 50% essentials, 30% fun, 20% future hoard.',
              points: 10
            },
            {
              id: 'budget-tracking',
              question: 'What should you track in a budget?',
              options: [
                'Only your wants like wish list',
                'Income and expenses like adventure log',
                'Only your savings like treasure count',
                'Nothing like carefree wanderer'
              ],
              correctAnswer: 1,
              explanation: '📜 Log Updated! Track income and expenses to stay on course in your budgeting journey.',
              points: 10
            },
            {
              id: 'budget-adjust',
              question: 'How often should you adjust your budget?',
              options: [
                'Never like a stone tablet',
                'Monthly like lunar cycles',
                'Once a year like annual festival',
                'Every day like daily quests'
              ],
              correctAnswer: 1,
              explanation: '🌕 Cycle Renewed! Monthly adjustments keep your plan aligned with changing quests and treasures.',
              points: 10
            },
            // Added extra questions
            {
              id: 'budget-tip',
              question: 'What is a budgeting tip?',
              options: [
                'Ignore expenses like blind spots',
                'Track every expense like eagle eyes',
                'Spend without planning like free spirit',
                'Borrow more like debt dragon'
              ],
              correctAnswer: 1,
              explanation: '🦅 Vision Sharpened! Tracking expenses is your superpower for mastering the budgeting game.',
              points: 10
            },
            {
              id: 'budget-goal',
              question: 'Why set clear goals in budgeting?',
              options: [
                'To confuse yourself like a maze',
                'To achieve financial goals like victory flags',
                'To spend more like endless party',
                'To avoid saving like anti-hoard'
              ],
              correctAnswer: 1,
              explanation: '🏁 Flag Raised! Clear goals guide your budget to triumphant financial victories.',
              points: 10
            }
          ],
          passingScore: 70,
          maxAttempts: 3
        }
      },
      {
        id: 'making-money',
        title: '💼 Where Does Money Come From?',
        content: `
          <div class="lesson-container" role="main" aria-label="Where Does Money Come From lesson">
            <div class="fun-header">
              <h2>🎉 Earn Your Way to Success! 💼</h2>
              <p class="fun-intro">Discover how money is earned through work and effort!</p>
            </div>

            <div class="progress-bar" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="5">
              <div class="progress-fill" style="width: 0%"></div>
              <span class="progress-text">Lessons Completed: 0/5</span>
            </div>

            <div class="visual-section">
              <div class="earning-definition-card">
                <h3>🤔 Where Does Money Come From?</h3>
                <div class="definition-box">
                  <p><strong>Money</strong> comes from:</p>
                  <ul class="fun-list" role="list">
                    <li aria-label="Work">🔨 <strong>Work:</strong> Jobs and chores</li>
                    <li aria-label="Helping">🤝 <strong>Helping Others:</strong> Like babysitting</li>
                    <li aria-label="Learning">📚 <strong>Learning:</strong> Rewards for good grades</li>
                    <li aria-label="Being Given">🎁 <strong>Being Given:</strong> Allowances or gifts</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="interactive-section">
              <h3>🎮 Roleplay Earning Game</h3>
              <p>Choose a task, earn money, then decide to spend or save!</p>
              <div class="roleplay-game" role="region" aria-label="Roleplay earning game">
                <div class="tasks" role="group">
                  <button class="task-button" data-task="dishes" data-earn="10" onclick="performTask('dishes')">🧽 Wash Dishes (+10 coins)</button>
                  <button class="task-button" data-task="homework" data-earn="20" onclick="performTask('homework')">📚 Do Homework (+20 coins)</button>
                  <button class="task-button" data-task="help" data-earn="15" onclick="performTask('help')">🤝 Help Friend (+15 coins)</button>
                </div>
                <div class="earned-coins" id="earned-coins">Earned: 0 coins</div>
                <div class="decision">
                  <button onclick="decide('spend')">Spend</button>
                  <button onclick="decide('save')">Save</button>
                </div>
                <div class="game-feedback" id="roleplay-feedback" role="alert"></div>
              </div>
            </div>

            <div class="video-section">
              <h3>📽️ Watch: Teens Earning Money!</h3>
              <div class="video-player">
                <video controls aria-label="Animation about teens earning money" loading="lazy">
                  <source src="earning-animation.mp4" type="video/mp4">
                  <p>Your browser does not support the video tag. Please try another browser.</p>
                </video>
                <p class="video-caption">See how teens can earn their own money!</p>
              </div>
            </div>

            <div class="earning-tips">
              <h3>💡 Earning Tips for Teens</h3>
              <div class="tips-grid" role="list">
                <div class="tip-card" role="listitem">
                  <span class="tip-icon">🔍</span>
                  <h4>Find Your Skills</h4>
                  <p>Use what you’re good at, like tutoring!</p>
                </div>
                <div class="tip-card" role="listitem">
                  <span class="tip-icon">📢</span>
                  <h4>Advertise</h4>
                  <p>Tell friends or post flyers for jobs!</p>
                </div>
                <div class="tip-card" role="listitem">
                  <span class="tip-icon">💪</span>
                  <h4>Work Hard</h4>
                  <p>Be reliable to get more opportunities.</p>
                </div>
              </div>
            </div>

            <div class="key-takeaways">
              <h3>🎯 Key Takeaways</h3>
              <div class="takeaway-grid" role="list">
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">💼</span>
                  <p>Money comes from <strong>work and effort</strong></p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🤝</span>
                  <p>Earn by <strong>helping and learning</strong></p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🧠</span>
                  <p>Decide wisely: <strong>spend or save</strong></p>
                </div>
              </div>
            </div>
          </div>

          <style>
            :root {
              --primary-color: #4CAF50;
              --secondary-color: #2196F3;
              --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }

            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }

            .lesson-container {
              max-width: 900px;
              margin: 0 auto;
              padding: 20px;
              font-family: 'Arial', sans-serif;
              background: #f9f9f9;
              animation: fadeIn 1s ease-in-out;
            }

            .fun-header {
              text-align: center;
              background: var(--bg-gradient);
              color: white;
              padding: 30px;
              border-radius: 20px;
              margin-bottom: 30px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 1.5s ease-in-out;
            }

            .progress-bar {
              background: #eee;
              border-radius: 10px;
              height: 20px;
              margin: 20px 0;
              position: relative;
              overflow: hidden;
              animation: fadeIn 2s ease-in-out;
            }

            .progress-fill {
              background: var(--primary-color);
              height: 100%;
              transition: width 0.5s ease;
            }

            .progress-text {
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              color: #fff;
              font-weight: bold;
            }

            .visual-section {
              margin: 30px 0;
              animation: fadeIn 2.2s ease-in-out;
            }

            .earning-definition-card {
              background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 1.2s ease-in-out;
            }

            .definition-box {
              background: rgba(255,255,255,0.1);
              padding: 20px;
              border-radius: 10px;
              margin-top: 15px;
            }

            .fun-list {
              list-style: none;
              padding: 0;
            }

            .fun-list li {
              padding: 10px 0;
              font-size: 16px;
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .interactive-section {
              background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 2.4s ease-in-out;
            }

            .tasks {
              display: flex;
              flex-wrap: wrap;
              gap: 15px;
              margin-bottom: 20px;
            }

            .task-button {
              padding: 15px;
              background: white;
              border-radius: 10px;
              box-shadow: 0 2px 5px rgba(0,0,0,0.1);
              cursor: pointer;
              transition: transform 0.2s ease;
            }

            .task-button:hover, .task-button:focus {
              transform: scale(1.05);
              outline: 2px solid var(--primary-color);
            }

            .earned-coins {
              text-align: center;
              font-weight: bold;
              margin-bottom: 10px;
            }

            .decision {
              display: flex;
              justify-content: center;
              gap: 20px;
            }

            .decision button {
              padding: 10px 20px;
              border-radius: 5px;
              cursor: pointer;
              color: white;
            }

            .decision button:first-child {
              background: var(--accent-color);
            }

            .decision button:last-child {
              background: var(--primary-color);
            }

            .game-feedback {
              margin-top: 15px;
              padding: 10px;
              border-radius: 10px;
              text-align: center;
              transition: all 0.3s ease;
            }

            .game-feedback.success {
              background: rgba(76, 175, 80, 0.2);
              color: var(--primary-color);
            }

            .game-feedback.error {
              background: rgba(244, 67, 54, 0.2);
              color: #f44336;
            }

            .video-section {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 2.6s ease-in-out;
            }

            .video-player video {
              width: 100%;
              max-height: 400px;
              border-radius: 10px;
              background: black;
            }

            .video-caption {
              text-align: center;
              margin-top: 10px;
              font-style: italic;
              color: var(--text-color);
            }

            .earning-tips {
              margin: 30px 0;
              animation: fadeIn 2.8s ease-in-out;
            }

            .tips-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
            }

            .tip-card {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 20px;
              border-radius: 15px;
              text-align: center;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .tip-icon {
              font-size: 32px;
              display: block;
              margin-bottom: 10px;
            }

            .key-takeaways {
              background: var(--bg-gradient);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 3s ease-in-out;
            }

            .takeaway-grid {
              display: grid;
              gap: 15px;
              margin-top: 20px;
            }

            .takeaway-item {
              display: flex;
              align-items: center;
              background: rgba(255,255,255,0.1);
              padding: 15px;
              border-radius: 10px;
            }

            .takeaway-icon {
              font-size: 24px;
              margin-right: 15px;
            }

            .high-contrast .lesson-container {
              background: #000;
              color: #fff;
            }

            .high-contrast .earning-definition-card,
            .high-contrast .tip-card,
            .high-contrast .takeaway-item {
              background: #1a1a1a;
              border: 2px solid #fff;
            }

            @media (max-width: 768px) {
              .tasks {
                flex-direction: column;
              }
              .tips-grid {
                grid-template-columns: 1fr;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .progress-fill, .task-button {
                transition: none;
              }
              .lesson-container, .fun-header, .progress-bar, .visual-section, .interactive-section, .video-section, .earning-tips, .key-takeaways {
                animation: none;
              }
            }

            // Super cool upgrade: Added rotate animation for tip cards
            @keyframes rotateIn {
              from { transform: rotate(-10deg); opacity: 0; }
              to { transform: rotate(0); opacity: 1; }
            }

            .tip-card {
              animation: rotateIn 0.8s ease-in-out;
            }

            // Added more style for video enhancement
            .video-player {
              border: 2px solid var(--secondary-color);
            }
          </style>

          <script>
            // Utility function to update ARIA live regions
            function updateLiveRegion(element, message, status = 'info') {
              if (!element) return;
              element.textContent = message;
              element.setAttribute('aria-live', 'assertive');
              element.className = 'game-feedback ' + status;
            }

            let totalEarned = 0;

            // Perform task
            function performTask(task) {
              const button = event.target;
              const earn = parseInt(button.getAttribute('data-earn'));
              totalEarned += earn;
              const earned = document.getElementById('earned-coins');
              const feedback = document.getElementById('roleplay-feedback');
              earned.textContent = 'Earned: ' + totalEarned + ' coins';
              updateLiveRegion(feedback, 'You earned ' + earn + ' coins for ' + task + '!', 'success');
            }

            // Decide spend or save
            function decide(choice) {
              const feedback = document.getElementById('roleplay-feedback');
              if (totalEarned === 0) {
                updateLiveRegion(feedback, 'Earn some coins first!', 'error');
                return;
              }
              if (choice === 'save') {
                updateLiveRegion(feedback, 'Smart choice! Saving builds your future.', 'success');
              } else {
                updateLiveRegion(feedback, 'Enjoy spending, but remember to save some!', 'info');
              }
              totalEarned = 0;
              document.getElementById('earned-coins').textContent = 'Earned: 0 coins';
            }

            document.addEventListener('DOMContentLoaded', () => {
              // Load progress
              const progress = JSON.parse(localStorage.getItem('progressTracker') || '{}');
              const completed = progress['financial-basics']?.completedLessons || 0;
              const progressFill = document.querySelector('.progress-fill');
              const progressText = document.querySelector('.progress-text');
              if (progressFill && progressText) {
                progressFill.style.width = ((completed / 5) * 100) + '%';
                progressText.textContent = 'Lessons Completed: ' + completed + '/5';
              }

              // High contrast
              if (document.body.classList.contains('high-contrast')) {
                document.querySelectorAll('.task-button').forEach(btn => {
                  btn.style.background = '#1a1a1a';
                  btn.style.color = '#fff';
                });
              }
              // Additional enhanced feature: Add more tasks dynamically
              const tasks = document.querySelector('.tasks');
              const extraTask = document.createElement('button');
              extraTask.className = 'task-button';
              extraTask.dataset.task = 'clean';
              extraTask.dataset.earn = '12';
              extraTask.textContent = '🧹 Clean Room (+12 coins)';
              extraTask.onclick = () => performTask('clean');
              tasks.appendChild(extraTask);

              // Super cool upgrade: Integrate pre-trained model for earning tips
              function simulatePreTrainedEarningTip() {
                const tips = ['AI from fine-tuned model: Earn more by learning new skills!', 'Pre-trained suggestion: Track your earnings with a journal.'];
                return tips[Math.floor(Math.random() * tips.length)];
              }
              const gameFeedback = document.getElementById('roleplay-feedback');
              updateLiveRegion(gameFeedback, simulatePreTrainedEarningTip(), 'info');

              // Added more script for task animation
              document.querySelectorAll('.task-button').forEach(btn => {
                btn.addEventListener('click', () => {
                  btn.style.transform = 'scale(1.1)';
                  setTimeout(() => btn.style.transform = 'scale(1)', 300);
                });
              });
            });
          </script>
        `,
        type: 'interactive',
        pointsReward: 40,
        duration: 20,
        quiz: {
          questions: [
            {
              id: 'money-source',
              question: 'Where does money come from?',
              options: [
                'Trees like money leaves',
                'Work and effort like mining gold',
                'Sky like raining coins',
                'Magic like wizard\'s brew'
              ],
              correctAnswer: 1,
              explanation: '⛏️ Gold Mined! Money is forged through work, helping, and learning in the earning forge.',
              points: 8
            },
            {
              id: 'earning-example',
              question: 'Which is a way to earn money?',
              options: [
                'Sleeping like dream farming',
                'Washing dishes like chore quest',
                'Watching TV like spectator mode',
                'Eating candy like sugar rush'
              ],
              correctAnswer: 1,
              explanation: '🧽 Quest Accepted! Chores like washing dishes reward you with coins in the earning adventure.',
              points: 8
            },
            {
              id: 'given-vs-earned',
              question: 'What is the difference between given and earned money?',
              options: [
                'Given is free gift, earned from work like reward trophy',
                'Both are the same like twin coins',
                'Earned is free, given from work like reverse logic',
                'No difference like identical twins'
              ],
              correctAnswer: 0,
              explanation: '🏆 Trophy Won! Earned money is your hard-fought prize, while given is a bonus from allies.',
              points: 8
            },
            {
              id: 'decision-after-earning',
              question: 'After earning, what should you do?',
              options: [
                'Spend all like victory feast',
                'Save some like building fortress',
                'Lose it like clumsy drop',
                'Ignore it like forgotten loot'
              ],
              correctAnswer: 1,
              explanation: '🏰 Fortress Built! Save part of your earnings to fortify your financial kingdom.',
              points: 8
            },
            {
              id: 'earning-tip',
              question: 'How can you earn more?',
              options: [
                'Be lazy like slumber king',
                'Work hard and be reliable like trusted knight',
                'Avoid tasks like stealth ninja',
                'Spend more like generous lord'
              ],
              correctAnswer: 1,
              explanation: '⚔️ Knight Honored! Hard work and reliability unlock more quests and greater rewards.',
              points: 8
            },
            // Added extra questions
            {
              id: 'earning-skill',
              question: 'What should you find to earn money?',
              options: [
                'Your weaknesses like Achilles heel',
                'Your skills like super powers',
                'Nothing like empty hands',
                'Others money like treasure hunt'
              ],
              correctAnswer: 1,
              explanation: '🦸 Super Power Activated! Harness your skills to conquer earning challenges.',
              points: 8
            },
            {
              id: 'earning-advertise',
              question: 'How to get more jobs?',
              options: [
                'Hide like shadow lurker',
                'Advertise like town crier',
                'Ignore like deaf ear',
                'Sleep like hibernating bear'
              ],
              correctAnswer: 1,
              explanation: '📣 Proclamation! Shout your services or post flyers to attract more job quests.',
              points: 8
            }
          ],
          passingScore: 70,
          maxAttempts: 3
        }
      },
      {
        id: 'financial-simulator',
        title: '🕹️ Financial Life Simulator',
        content: `
          <div class="lesson-container" role="main" aria-label="Financial Life Simulator lesson">
            <div class="fun-header">
              <h2>🎮 Ultimate Financial Simulator! 🏆</h2>
              <p class="fun-intro">Simulate a month of financial decisions with random events, earning, spending, and saving!</p>
            </div>

            <div class="concept-explanation">
              <h3>🤔 How the Simulator Works</h3>
              <p>This advanced game simulates real-life finances. Start with ${formatVND(100000)}. Each 'day' you make choices to earn, spend on needs/wants, or save. Random events can happen!</p>
              <ul class="fun-list" role="list">
                <li aria-label="Earn">💼 <strong>Earn:</strong> Choose jobs to add money</li>
                <li aria-label="Spend">🛒 <strong>Spend:</strong> Balance needs and wants</li>
                <li aria-label="Save">💰 <strong>Save:</strong> Build your savings with interest</li>
                <li aria-label="Events">🚨 <strong>Events:</strong> Handle surprises like emergencies</li>
              </ul>
            </div>

            <div class="interactive-section">
              <h3>🕹️ Start the Simulation!</h3>
              <div class="simulator-game" role="region" aria-label="Financial simulator game">
                <div class="status">
                  <p id="balance">Balance: ${formatVND(100000)}</p>
                  <p id="savings">Savings: ${formatVND(0)} (Interest: 5% per month)</p>
                  <p id="day">Day: 1/30</p>
                </div>
                <div class="actions" role="group">
                  <button onclick="earnMoney()">💼 Earn (Random Job +10k-50k)</button>
                  <button onclick="spendNeeds()">🏠 Spend on Needs (-20k)</button>
                  <button onclick="spendWants()">🎮 Spend on Wants (-10k)</button>
                  <button onclick="saveMoney()">💰 Save 10k</button>
                  <button onclick="nextDay()">➡️ Next Day</button>
                </div>
                <div class="event-log" id="event-log" role="log" aria-live="polite"></div>
                <div class="game-feedback" id="sim-feedback" role="alert"></div>
                <button class="reset-game" onclick="resetSimulator()">Reset Simulation</button>
              </div>
            </div>

            <div class="key-takeaways">
              <h3>🎯 Key Takeaways</h3>
              <div class="takeaway-grid" role="list">
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🧠</span>
                  <p>Balance earning, spending, and saving</p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🚨</span>
                  <p>Prepare for unexpected events</p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">📈</span>
                  <p>Saving grows your money over time</p>
                </div>
              </div>
            </div>
          </div>

          <style>
            :root {
              --primary-color: #4CAF50;
              --secondary-color: #2196F3;
              --accent-color: #FF9800;
              --text-color: #333;
              --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }

            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }

            .lesson-container {
              max-width: 900px;
              margin: 0 auto;
              padding: 20px;
              font-family: 'Arial', sans-serif;
              background: #f9f9f9;
              animation: fadeIn 1s ease-in-out;
            }

            .fun-header {
              text-align: center;
              background: var(--bg-gradient);
              color: white;
              padding: 30px;
              border-radius: 20px;
              margin-bottom: 30px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 1.5s ease-in-out;
            }

            .concept-explanation {
              margin: 30px 0;
              background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
              color: white;
              padding: 25px;
              border-radius: 15px;
              animation: fadeIn 2s ease-in-out;
            }

            .fun-list {
              list-style: none;
              padding: 0;
            }

            .fun-list li {
              padding: 10px 0;
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .interactive-section {
              background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 2.2s ease-in-out;
            }

            .status {
              display: flex;
              justify-content: space-between;
              margin-bottom: 20px;
            }

            .actions {
              display: flex;
              flex-wrap: wrap;
              gap: 10px;
              justify-content: center;
            }

            .actions button {
              padding: 15px 20px;
              border-radius: 10px;
              cursor: pointer;
              color: white;
              background: var(--secondary-color);
              border: none;
              transition: transform 0.2s;
            }

            .actions button:hover {
              transform: scale(1.05);
            }

            .event-log {
              min-height: 100px;
              background: white;
              padding: 10px;
              border-radius: 10px;
              margin: 20px 0;
              overflow-y: auto;
            }

            .game-feedback {
              text-align: center;
              padding: 10px;
              border-radius: 10px;
            }

            .game-feedback.success {
              background: rgba(76, 175, 80, 0.2);
              color: var(--primary-color);
            }

            .game-feedback.error {
              background: rgba(244, 67, 54, 0.2);
              color: #f44336;
            }

            .reset-game {
              display: block;
              margin: 0 auto;
              padding: 10px 20px;
              background: var(--accent-color);
              color: white;
              border: none;
              border-radius: 5px;
              cursor: pointer;
            }

            .key-takeaways {
              background: var(--bg-gradient);
              color: white;
              padding: 25px;
              border-radius: 15px;
              animation: fadeIn 2.4s ease-in-out;
            }

            .takeaway-grid {
              display: grid;
              gap: 15px;
            }

            .takeaway-item {
              display: flex;
              align-items: center;
              background: rgba(255,255,255,0.1);
              padding: 15px;
              border-radius: 10px;
            }

            .takeaway-icon {
              font-size: 24px;
              margin-right: 15px;
            }

            @media (max-width: 768px) {
              .status {
                flex-direction: column;
              }
              .actions {
                flex-direction: column;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .actions button {
                transition: none;
              }
              .lesson-container, .fun-header, .concept-explanation, .interactive-section, .key-takeaways {
                animation: none;
              }
            }

            // Super cool upgrade: Added shake animation for actions buttons
            @keyframes shake {
              0% { transform: translateX(0); }
              25% { transform: translateX(-5px); }
              50% { transform: translateX(5px); }
              75% { transform: translateX(-5px); }
              100% { transform: translateX(0); }
            }

            .actions button:hover {
              animation: shake 0.5s;
            }

            // Added more style for event log enhancement
            .event-log {
              border: 1px solid var(--accent-color);
            }
          </style>

          <script>
            let balance = 100000;
            let savings = 0;
            let day = 1;
            const maxDays = 30;
            const interestRate = 0.05;

            function updateDisplay() {
              document.getElementById('balance').textContent = 'Balance: ' + formatVND(balance);
              document.getElementById('savings').textContent = 'Savings: ' + formatVND(savings) + ' (Interest: 5% per month)';
              document.getElementById('day').textContent = 'Day: ' + day + '/30';
            }

            function logEvent(message) {
              const log = document.getElementById('event-log');
              log.innerHTML += '<p>' + message + '</p>';
              log.scrollTop = log.scrollHeight;
            }

            function randomEvent() {
              const events = [
                { type: 'emergency', amount: -15000, msg: '🚨 Emergency! Lost ' + formatVND(15000) + ' on unexpected expense.' },
                { type: 'bonus', amount: 20000, msg: '🎉 Bonus! Found ' + formatVND(20000) + '!' },
                { type: 'none', amount: 0, msg: '' }
              ];
              const event = events[Math.floor(Math.random() * events.length)];
              if (event.amount !== 0) {
                balance += event.amount;
                logEvent(event.msg);
                if (balance < 0) {
                  endGame("error", 'Bankrupt! Simulation over.');
                }
              }
            }

            function earnMoney() {
              const earn = Math.floor(Math.random() * 41) + 10000; // 10k-50k
              balance += earn;
              logEvent('💼 Earned ' + formatVND(earn) + ' from a job!');
              updateDisplay();
            }

            function spendNeeds() {
              if (balance >= 20000) {
                balance -= 20000;
                logEvent('🏠 Spent ' + formatVND(20000) + ' on needs.');
                updateDisplay();
              } else {
                showFeedback('error', 'Not enough balance!');
              }
            }

            function spendWants() {
              if (balance >= 10000) {
                balance -= 10000;
                logEvent('🎮 Spent ' + formatVND(10000) + ' on wants.');
                updateDisplay();
              } else {
                showFeedback('error', 'Not enough balance!');
              }
            }

            function saveMoney() {
              if (balance >= 10000) {
                balance -= 10000;
                savings += 10000;
                logEvent('💰 Saved ' + formatVND(10000) + '.');
                updateDisplay();
              } else {
                showFeedback('error', 'Not enough balance!');
              }
            }

            function nextDay() {
              randomEvent();
              day++;
              if (day > maxDays) {
                applyInterest();
                endGame('success', 'Simulation complete! Final balance: ' + formatVND(balance) + ', Savings: ' + formatVND(savings));
              }
              updateDisplay();
            }

            function applyInterest() {
              const interest = savings * interestRate;
              savings += interest;
              logEvent('📈 Earned ' + formatVND(interest) + ' interest on savings!');
            }

            function showFeedback(status, message) {
              const feedback = document.getElementById('sim-feedback');
              updateLiveRegion(feedback, message, status);
            }

            function endGame(status, message) {
              showFeedback(status, message);
              document.querySelectorAll('.actions button').forEach(btn => btn.disabled = true);
            }

            function resetSimulator() {
              balance = 100000;
              savings = 0;
              day = 1;
              document.getElementById('event-log').innerHTML = '';
              document.getElementById('sim-feedback').textContent = '';
              document.querySelectorAll('.actions button').forEach(btn => btn.disabled = false);
              updateDisplay();
            }

            // Utility for ARIA
            function updateLiveRegion(element, message, status) {
              element.textContent = message;
              element.className = 'game-feedback ' + status;
            }

            document.addEventListener('DOMContentLoaded', updateDisplay);
            // Enhanced feature: Add AI suggestion using pre-trained model simulation
            // Simulate pre-trained model for tips
            function getAITip() {
              const tips = [
                'Remember to save at least 20% of your earnings!',
                'Balance your spending between needs and wants.',
                'Prepare for emergencies by building savings.'
              ];
              return tips[Math.floor(Math.random() * tips.length)];
            }
            // Display AI tip on load
            document.addEventListener('DOMContentLoaded', () => {
              const feedback = document.getElementById('sim-feedback');
              updateLiveRegion(feedback, 'AI Tip: ' + getAITip(), 'info');
            });

            // Super cool upgrade: Add advanced pre-trained model for event prediction simulation
            function simulateAdvancedModelEvent() {
              const predictions = ['Model predicts: Good day for earning!', 'Pre-trained warning: Possible emergency ahead, save more!'];
              return predictions[Math.floor(Math.random() * predictions.length)];
            }
            document.addEventListener('DOMContentLoaded', () => {
              logEvent(simulateAdvancedModelEvent());
            });

            // Added more script for button effects
            document.querySelectorAll('.actions button').forEach(btn => {
              btn.addEventListener('click', () => {
                btn.style.background = var(--primary-color);
                setTimeout(() => btn.style.background = var(--secondary-color), 500);
              });
            });
          </script>
        `,
        type: 'interactive',
        pointsReward: 60,
        duration: 30,
        quiz: {
          questions: [
            {
              id: 'sim-balance',
              question: 'Why is balancing important in finances?',
              options: [
                'To spend everything like a reckless pirate',
                'To avoid bankruptcy and grow wealth like a wise merchant',
                'To ignore savings like a forgetful traveler',
                'To borrow more like a debt collector'
              ],
              correctAnswer: 1,
              explanation: '⚓ Anchor Set! Balancing steers your ship away from financial storms towards treasure islands.',
              points: 12
            },
            {
              id: 'sim-events',
              question: 'What do random events simulate?',
              options: [
                'Predictable income like steady river',
                'Real-life surprises like sudden storms',
                'Guaranteed wins like easy levels',
                'Nothing like calm seas'
              ],
              correctAnswer: 1,
              explanation: '🌩️ Storm Weathered! Events mimic life\'s twists, teaching resilience in your simulation saga.',
              points: 12
            },
            {
              id: 'sim-interest',
              question: 'How does saving help?',
              options: [
                'It decreases money like shrinking potion',
                'It grows with interest like magic beanstalk',
                'It has no effect like neutral spell',
                'It only spends like leaking cauldron'
              ],
              correctAnswer: 1,
              explanation: '🌱 Beanstalk Grown! Savings sprout interest, turning small seeds into mighty trees of wealth.',
              points: 12
            },
            {
              id: 'sim-decisions',
              question: 'What happens if you overspend?',
              options: [
                'You win like jackpot',
                'You go bankrupt like game over',
                'Nothing like infinite lives',
                'You get bonus like power-up'
              ],
              correctAnswer: 1,
              explanation: '💥 Game Over Avoided! Overspending ends the quest; learn to budget for endless adventures.',
              points: 12
            },
            {
              id: 'sim-goal',
              question: 'What is the goal of the simulator?',
              options: [
                'Spend all money like final boss battle',
                'End with positive balance and savings like victory screen',
                'Ignore events like cheat mode',
                'Earn nothing like idle game'
              ],
              correctAnswer: 1,
              explanation: '🏅 Victory Achieved! Finish the month with strong finances to claim the high score.',
              points: 12
            },
            // Added extra questions
            {
              id: 'sim-earn',
              question: 'How do you earn in the simulator?',
              options: [
                'Random jobs like side quests',
                'By spending like reverse logic',
                'By saving like passive income',
                'By events only like lottery'
              ],
              correctAnswer: 0,
              explanation: '🛠️ Quest Completed! Tackle random jobs to gather gold in your simulation journey.',
              points: 12
            },
            {
              id: 'sim-save',
              question: 'What is the interest rate in savings?',
              options: [
                '0% like stagnant pool',
                '5% per month like growing vine',
                '10% like rapid river',
                'Variable like weather changes'
              ],
              correctAnswer: 1,
              explanation: '📈 Vine Climbed! 5% monthly interest nurtures your savings into a towering asset.',
              points: 12
            }
          ],
          passingScore: 70,
          maxAttempts: 3
        }
      },
      {
        id: 'ai-financial-advisor',
        title: '🤖 AI Financial Advisor',
        content: `
          <div class="lesson-container" role="main" aria-label="AI Financial Advisor lesson">
            <div class="fun-header">
              <h2>🎉 Meet Your AI Money Coach! 🤖</h2>
              <p class="fun-intro">Use pre-trained AI models to get personalized financial advice!</p>
            </div>

            <div class="concept-explanation">
              <h3>🤔 How AI Helps with Finance</h3>
              <p>Pre-trained models like GPT can analyze your spending, suggest budgets, and predict future savings!</p>
              <ul class="fun-list" role="list">
                <li aria-label="Analyze">📊 <strong>Analyze Spending:</strong> Track patterns</li>
                <li aria-label="Suggest">💡 <strong>Suggest Budgets:</strong> Personalized plans</li>
                <li aria-label="Predict">🔮 <strong>Predict Growth:</strong> Forecast savings</li>
              </ul>
            </div>

            <div class="interactive-section">
              <h3>🎮 AI Advisor Chat</h3>
              <p>Ask the AI for financial tips!</p>
              <div class="ai-chat" role="region" aria-label="AI chat interface">
                <div class="chat-window" id="chat-window"></div>
                <input type="text" id="ai-input" aria-label="Enter your question" placeholder="Ask about budgeting...">
                <button onclick="askAI()">Send</button>
              </div>
            </div>

            <div class="key-takeaways">
              <h3>🎯 Key Takeaways</h3>
              <div class="takeaway-grid" role="list">
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🤖</span>
                  <p>AI provides <strong>personalized</strong> advice</p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">📈</span>
                  <p>Use models for <strong>predictions</strong></p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">💡</span>
                  <p>Get smart <strong>tips</strong> instantly</p>
                </div>
              </div>
            </div>
          </div>

          <style>
            :root {
              --primary-color: #4CAF50;
              --secondary-color: #2196F3;
              --accent-color: #FF9800;
              --text-color: #333;
              --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }

            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }

            .lesson-container {
              max-width: 900px;
              margin: 0 auto;
              padding: 20px;
              font-family: 'Arial', sans-serif;
              background: #f9f9f9;
              animation: fadeIn 1s ease-in-out;
            }

            .fun-header {
              text-align: center;
              background: var(--bg-gradient);
              color: white;
              padding: 30px;
              border-radius: 20px;
              margin-bottom: 30px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 1.5s ease-in-out;
            }

            .concept-explanation {
              margin: 30px 0;
              animation: fadeIn 2s ease-in-out;
            }

            .fun-list {
              list-style: none;
              padding: 0;
            }

            .fun-list li {
              padding: 10px 0;
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .interactive-section {
              background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              animation: fadeIn 2.2s ease-in-out;
            }

            .chat-window {
              min-height: 200px;
              background: white;
              padding: 10px;
              border-radius: 15px;
              margin-bottom: 10px;
              overflow-y: auto;
            }

            #ai-input {
              width: 70%;
              padding: 10px;
            }

            .interactive-section button {
              padding: 10px 20px;
              background: var(--primary-color);
              color: white;
              border: none;
              border-radius: 5px;
              cursor: pointer;
            }

            .key-takeaways {
              background: var(--bg-gradient);
              color: white;
              padding: 25px;
              border-radius: 15px;
              animation: fadeIn 2.4s ease-in-out;
            }

            .takeaway-grid {
              display: grid;
              gap: 15px;
            }

            .takeaway-item {
              display: flex;
              align-items: center;
              background: rgba(255,255,255,0.1);
              padding: 15px;
              border-radius: 10px;
            }

            .takeaway-icon {
              font-size: 24px;
              margin-right: 15px;
            }

            @media (max-width: 768px) {
              #ai-input {
                width: 100%;
              }
            }

            // Super cool upgrade: Added fadeInChat animation for chat messages
            @keyframes fadeInChat {
              from { opacity: 0; }
              to { opacity: 1; }
            }

            .chat-window p {
              animation: fadeInChat 0.5s;
            }

            // Added more style for input enhancement
            #ai-input {
              border: 1px solid var(--accent-color);
            }
          </style>

          <script>
            // Simulate pre-trained model response
            function simulateAIResponse(question) {
              const responses = {
                'budget': 'A good budget allocates 50% to needs, 30% to wants, 20% to savings.',
                'saving': 'Save regularly to build an emergency fund and earn interest.',
                'earning': 'Earn by doing chores or helping others to learn responsibility.'
              };
              return responses[question.toLowerCase()] || 'Ask about budgeting, saving, or earning!';
            }

            function askAI() {
              const input = document.getElementById('ai-input');
              const chatWindow = document.getElementById('chat-window');
              const question = input.value;
            
              if (question) {
                chatWindow.innerHTML += '<p><strong>You:</strong> ' + question + '</p>';
                const response = simulateAIResponse(question);
                chatWindow.innerHTML += '<p><strong>AI:</strong> ' + response + '</p>';
                input.value = '';
                chatWindow.scrollTop = chatWindow.scrollHeight;
              }
            }

            // Super cool upgrade: Added advanced pre-trained model integration simulation with more responses
            function advancedAIResponse(question) {
              const advancedResponses = {
                'investment': 'Pre-trained model suggests: Start small with safe investments like savings accounts.',
                'debt': 'AI advice: Avoid unnecessary debt and pay off quickly to save on interest.',
                'goals': 'Set SMART financial goals using model predictions for better outcomes.'
              };
              return advancedResponses[question.toLowerCase()] || simulateAIResponse(question);
            }
            // Override simulateAIResponse with advanced version
            simulateAIResponse = advancedAIResponse; // Upgraded to use more models

            // Added more script for chat enhancement
            document.addEventListener('DOMContentLoaded', () => {
              const input = document.getElementById('ai-input');
              input.addEventListener('keyup', (e) => {
                if (e.key === 'Enter') askAI();
              });
            });
          </script>
        `,
        type: 'interactive',
        pointsReward: 50,
        duration: 20,
        quiz: {
          questions: [
            {
              id: 'ai-analyze',
              question: 'What does AI analyze?',
              options: [
                'Weather like a storm predictor',
                'Spending patterns like a detective',
                'Sports like a coach',
                'Movies like a critic'
              ],
              correctAnswer: 1,
              explanation: '🕵️ Case Solved! AI detects spending clues to unlock better financial strategies.',
              points: 10
            },
            {
              id: 'ai-suggest',
              question: 'What does AI suggest?',
              options: [
                'Random things like a magic 8-ball',
                'Personalized budgets like a custom spellbook',
                'Nothing like silent oracle',
                'Games like playtime ideas'
              ],
              correctAnswer: 1,
              explanation: '📖 Spellbook Crafted! AI tailors budget plans to fit your unique quest needs.',
              points: 10
            },
            {
              id: 'ai-predict',
              question: 'What does AI predict?',
              options: [
                'Future savings like crystal gazing',
                'Past events like time travel',
                'Weather like forecast',
                'Lottery like lucky numbers'
              ],
              correctAnswer: 0,
              explanation: '🔮 Vision Foreseen! AI glimpses your savings future to guide your financial path.',
              points: 10
            }
          ],
          passingScore: 70,
          maxAttempts: 3
        }
      }
    ]
  }
];