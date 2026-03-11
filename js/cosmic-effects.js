/* COSMIC EFFECTS - SPARKLES, HEBREW LETTERS, TREE OF LIFE */

(function() {
  'use strict';

  // CREATE SPARKLE EFFECT ON CLICK
  document.addEventListener('click', function(e) {
    createSparkles(e.clientX, e.clientY);
  });

  function createSparkles(x, y) {
    const sparkleCount = 8;
    for (let i = 0; i < sparkleCount; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle';
      sparkle.style.left = x + 'px';
      sparkle.style.top = y + 'px';
      
      const angle = (i / sparkleCount) * Math.PI * 2;
      const velocity = 5 + Math.random() * 5;
      const tx = Math.cos(angle) * velocity * 100;
      const ty = Math.sin(angle) * velocity * 100;
      
      sparkle.style.setProperty('--tx', tx + 'px');
      sparkle.style.setProperty('--ty', ty + 'px');
      
      document.body.appendChild(sparkle);
      
      setTimeout(() => sparkle.remove(), 1000);
    }
  }

  // CREATE FLOATING HEBREW LETTERS
  function createFloatingHebrew() {
    const hebrewLetters = ['ש', 'י', 'ת', 'ה', 'ל', 'ב', 'כ', 'ד', 'ו', 'ה'];
    const letter = hebrewLetters[Math.floor(Math.random() * hebrewLetters.length)];
    
    const floatingLetter = document.createElement('div');
    floatingLetter.className = 'floating-hebrew';
    floatingLetter.textContent = letter;
    floatingLetter.style.left = Math.random() * 100 + '%';
    floatingLetter.style.top = Math.random() * 100 + '%';
    floatingLetter.style.animationDelay = Math.random() * 2 + 's';
    
    document.body.appendChild(floatingLetter);
    
    setTimeout(() => floatingLetter.remove(), 6000);
  }

  // CREATE FLOATING LETTERS PERIODICALLY
  setInterval(createFloatingHebrew, 3000);

  // CREATE TREE OF LIFE OVERLAY
  function createTreeOfLife() {
    const treeOfLife = document.createElement('div');
    treeOfLife.className = 'tree-of-life';
    treeOfLife.innerHTML = `
      <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" class="tree-svg">
        <!-- SEPHIROT (10 SPHERES) -->
        <!-- Kether (Crown) -->
        <circle cx="150" cy="30" r="20" class="sephira kether" />
        
        <!-- Chokmah (Wisdom) -->
        <circle cx="80" cy="80" r="18" class="sephira chokmah" />
        
        <!-- Binah (Understanding) -->
        <circle cx="220" cy="80" r="18" class="sephira binah" />
        
        <!-- Chesed (Mercy) -->
        <circle cx="60" cy="150" r="16" class="sephira chesed" />
        
        <!-- Gevurah (Severity) -->
        <circle cx="240" cy="150" r="16" class="sephira gevurah" />
        
        <!-- Tiphareth (Beauty) -->
        <circle cx="150" cy="200" r="20" class="sephira tiphareth" />
        
        <!-- Netzach (Victory) -->
        <circle cx="80" cy="270" r="15" class="sephira netzach" />
        
        <!-- Hod (Splendor) -->
        <circle cx="220" cy="270" r="15" class="sephira hod" />
        
        <!-- Yesod (Foundation) -->
        <circle cx="150" cy="330" r="18" class="sephira yesod" />
        
        <!-- Malkuth (Kingdom) -->
        <circle cx="150" cy="380" r="12" class="sephira malkuth" />
        
        <!-- PATHS (CONNECTIONS) -->
        <line x1="150" y1="50" x2="80" y2="62" class="path" />
        <line x1="150" y1="50" x2="220" y2="62" class="path" />
        <line x1="80" y1="98" x2="220" y2="98" class="path" />
        <line x1="80" y1="98" x2="60" y2="134" class="path" />
        <line x1="220" y1="98" x2="240" y2="134" class="path" />
        <line x1="60" y1="166" x2="150" y2="180" class="path" />
        <line x1="240" y1="166" x2="150" y2="180" class="path" />
        <line x1="150" y1="220" x2="80" y2="255" class="path" />
        <line x1="150" y1="220" x2="220" y2="255" class="path" />
        <line x1="80" y1="285" x2="150" y2="312" class="path" />
        <line x1="220" y1="285" x2="150" y2="312" class="path" />
        <line x1="150" y1="348" x2="150" y2="368" class="path" />
      </svg>
    `;
    
    document.body.appendChild(treeOfLife);
  }

  // CREATE TREE OF LIFE ON PAGE LOAD
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createTreeOfLife);
  } else {
    createTreeOfLife();
  }

  console.log('✓ 🌌 Metanoia Unlimited Cosmic Effects Loaded');
})();

// ADD STYLES FOR COSMIC EFFECTS
const style = document.createElement('style');
style.textContent = `
  /* SPARKLE EFFECT */
  .sparkle {
    position: fixed;
    pointer-events: none;
    width: 10px;
    height: 10px;
    background: radial-gradient(circle, #ffd700, #00bcd4);
    border-radius: 50%;
    box-shadow: 0 0 10px #ffd700;
    animation: sparkle-burst 1s ease-out forwards;
    z-index: 9999;
  }

  @keyframes sparkle-burst {
    0% {
      opacity: 1;
      transform: translate(0, 0) scale(1) rotate(0deg);
    }
    100% {
      opacity: 0;
      transform: translate(var(--tx), var(--ty)) scale(0) rotate(360deg);
    }
  }

  /* FLOATING HEBREW LETTERS */
  .floating-hebrew {
    position: fixed;
    font-size: 32px;
    color: rgba(139, 92, 246, 0.6);
    text-shadow: 0 0 10px rgba(139, 92, 246, 0.8);
    pointer-events: none;
    z-index: 100;
    animation: float-hebrew 6s ease-in-out forwards;
    font-weight: bold;
  }

  @keyframes float-hebrew {
    0% {
      transform: translateY(0px) translateX(0px) rotate(0deg);
      opacity: 0.3;
    }
    50% {
      opacity: 0.8;
    }
    100% {
      transform: translateY(-200px) translateX(100px) rotate(360deg);
      opacity: 0;
    }
  }

  /* TREE OF LIFE */
  .tree-of-life {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 300px;
    height: 400px;
    opacity: 0.15;
    pointer-events: none;
    z-index: 50;
  }

  .tree-svg {
    width: 100%;
    height: 100%;
    filter: drop-shadow(0 0 10px rgba(0, 188, 212, 0.4));
  }

  .sephira {
    fill: none;
    stroke: #ffd700;
    stroke-width: 2;
    filter: drop-shadow(0 0 5px rgba(255, 215, 0, 0.6));
  }

  .sephira.tiphareth {
    stroke: #00bcd4;
    filter: drop-shadow(0 0 8px rgba(0, 188, 212, 0.8));
  }

  .path {
    stroke: rgba(139, 92, 246, 0.5);
    stroke-width: 1;
    stroke-dasharray: 5, 5;
  }

  /* RESPONSIVE */
  @media (max-width: 768px) {
    .tree-of-life {
      width: 200px;
      height: 300px;
    }

    .floating-hebrew {
      font-size: 24px;
    }

    .sparkle {
      width: 8px;
      height: 8px;
    }
  }
`;
document.head.appendChild(style);
