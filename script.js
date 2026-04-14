document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById('preloader');
    const loadingBar = document.querySelector('.loading-bar');
    const mainContent = document.getElementById('main-content');

    // Simulate loading progress
    let progress = 0;
    
    // Animate loader to 100% over ~2.5 seconds
    const interval = setInterval(() => {
        progress += 4; // increment 4%
        loadingBar.style.width = `${progress}%`;

        if (progress >= 100) {
            clearInterval(interval);
            loadingBar.style.width = `100%`;
            
            // Wait slightly after 100% then hide preloader
            setTimeout(() => {
                preloader.classList.add('fade-out');
                
                // Show main content
                setTimeout(() => {
                    mainContent.classList.remove('hidden');
                }, 300); // Wait for preloader to fade out partially before revealing content
                
            }, 400); // hold at 100% for 400ms
        }
    }, 100); // 100ms interval (25 ticks = 2.5s)

    // Add haptic feedback to buttons to feel like an app
    const buttons = document.querySelectorAll('.action-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (navigator.vibrate) {
                navigator.vibrate(30); // subtly short vibrate on button click
            }
        });
    });

    // === UTILS ===
    const lockScroll = () => {
        document.body.style.overflow = 'hidden';
        document.body.style.touchAction = 'none';
    };
    const unlockScroll = () => {
        document.body.style.overflow = '';
        document.body.style.touchAction = '';
    };

    // === PIN PAD LOGIC ===
    const pinModal = document.getElementById('pin-modal');
    const pinInput = document.getElementById('pin-input');
    const openPinBtn = document.getElementById('btn-senha');
    const closePinBtn = document.getElementById('close-modal');
    const pinKeys = document.querySelectorAll('.key');

    let currentPin = "";

    openPinBtn.addEventListener('click', () => {
        pinModal.classList.remove('hidden');
        lockScroll();
        currentPin = "";
        pinInput.value = "";
    });

    closePinBtn.addEventListener('click', () => {
        pinModal.classList.add('hidden');
        unlockScroll();
    });

    pinKeys.forEach(key => {
        key.addEventListener('click', () => {
            if (key.classList.contains('clear')) {
                currentPin = "";
            } else if (key.id === 'pin-submit') {
                if (currentPin === "22022001") { 
                    pinModal.classList.add('hidden');
                    document.getElementById('success-modal').classList.remove('hidden');
                } else {
                    alert("Senha incorreta. Tente novamente.");
                    currentPin = "";
                }
            } else {
                if (currentPin.length < 8) {
                    currentPin += key.innerText;
                }
            }
            pinInput.value = currentPin; // Display actual numbers as requested
        });
    });

    document.getElementById('close-success').addEventListener('click', () => {
        document.getElementById('success-modal').classList.add('hidden');
    });

    // === MEMORY GAME LOGIC ===
    const memoryModal = document.getElementById('memory-modal');
    const memoryGrid = document.getElementById('memory-grid');
    const openMemoryBtn = document.getElementById('btn-lembra');
    const closeMemoryBtn = document.getElementById('close-memory');
    const completionMsg = document.getElementById('memory-completion');

    const images = [
        'download (1).jpg', 'download (2).jpg', 'download (3).jpg',
        'download (4).jpg', 'download (5).jpg', 'download (6).jpg',
        'hero.webp'
    ];
    
    let cards = [...images, ...images]; // Duplicate images for matching
    let flippedCards = [];
    let matchedCount = 0;
    let lockBoard = false;

    function shuffle(array) {
        array.sort(() => Math.random() - 0.5);
    }

    function createBoard() {
        memoryGrid.innerHTML = '';
        completionMsg.classList.add('hidden');
        matchedCount = 0;
        flippedCards = [];
        shuffle(cards);

        cards.forEach((img, index) => {
            const card = document.createElement('div');
            card.classList.add('memory-card');
            card.dataset.img = img;
            card.innerHTML = `
                <div class="memory-card-front">?</div>
                <div class="memory-card-back">
                    <img src="${img}" alt="Memória">
                </div>
            `;
            card.addEventListener('click', flipCard);
            memoryGrid.appendChild(card);
        });
    }

    function flipCard() {
        if (lockBoard || this.classList.contains('flipped') || flippedCards.includes(this)) return;

        this.classList.add('flipped');
        flippedCards.push(this);

        if (flippedCards.length === 2) {
            checkMatch();
        }
    }

    function checkMatch() {
        lockBoard = true;
        const [card1, card2] = flippedCards;

        if (card1.dataset.img === card2.dataset.img) {
            matchedCount += 2;
            flippedCards = [];
            lockBoard = false;
            if (matchedCount === cards.length) {
                setTimeout(() => {
                    completionMsg.classList.remove('hidden');
                }, 500);
            }
        } else {
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                flippedCards = [];
                lockBoard = false;
            }, 1000);
        }
    }

    openMemoryBtn.addEventListener('click', () => {
        memoryModal.classList.remove('hidden');
        lockScroll();
        createBoard();
    });

    closeMemoryBtn.addEventListener('click', () => {
        memoryModal.classList.add('hidden');
        unlockScroll();
    });

    // === LOVE LOGIC ===
    const loveModal = document.getElementById('love-modal');
    const loveList = document.getElementById('love-list');
    const openLoveBtn = document.getElementById('btn-coisas');
    const closeLoveBtn = document.getElementById('close-love');
    const showPhraseBtn = document.getElementById('show-phrase-btn');

    const lovePhrases = [
        "Seu sorriso que muda o clima de qualquer lugar",
        "A forma como você parece leve, mesmo sendo tão incrível",
        "Sua confiança sem precisar provar nada pra ninguém",
        "O jeito que você se expressa com naturalidade",
        "Sua elegância — até nas coisas mais simples",
        "Como você consegue ser forte e delicada ao mesmo tempo",
        "Sua autenticidade, sem tentar ser alguém que não é",
        "O brilho que você tem, mesmo quando não percebe",
        "Sua inteligência e a forma como você se posiciona",
        "Sua força silenciosa",
        "E, acima de tudo… o jeito que você existe no mundo"
    ];

    let phraseIndex = 0;

    openLoveBtn.addEventListener('click', () => {
        loveModal.classList.remove('hidden');
        lockScroll();
        // Auto scroll to current bottom in case there are already cards
        setTimeout(() => {
            const modal = loveModal.querySelector('.modal-content');
            modal.scrollTop = modal.scrollHeight;
        }, 50);
    });

    closeLoveBtn.addEventListener('click', () => {
        loveModal.classList.add('hidden');
        unlockScroll();
    });

    showPhraseBtn.addEventListener('click', () => {
        if (phraseIndex < lovePhrases.length) {
            const card = document.createElement('div');
            card.classList.add('love-card');
            card.innerText = lovePhrases[phraseIndex];
            loveList.appendChild(card);
            
            // Auto scroll to bottom
            setTimeout(() => {
                const modal = loveModal.querySelector('.modal-content');
                modal.scrollTop = modal.scrollHeight;
            }, 50);

            phraseIndex++;
            
            if (phraseIndex === lovePhrases.length) {
                showPhraseBtn.innerText = "E eu poderia citar muito mais ❤️";
                showPhraseBtn.disabled = true;
                showPhraseBtn.style.opacity = "0.5";
            }
        }
    });

    // === FINAL LOGIC ===
    const finalModal = document.getElementById('final-modal');
    const openFinalBtn = document.getElementById('btn-adivinhar');
    const closeFinalBtn = document.getElementById('close-final');
    const stackImages = document.querySelectorAll('.stack-img');
    const stackContainer = document.querySelector('.stack-container');
    const stackHint = document.getElementById('stack-hint');

    let swipedCount = 0;

    openFinalBtn.addEventListener('click', () => {
        finalModal.classList.remove('hidden');
        lockScroll();
        // Reset stack completely
        swipedCount = 0;
        stackImages.forEach(img => img.classList.remove('slide-out'));
        stackContainer.classList.remove('hidden');
        stackHint.classList.remove('hidden');
    });

    closeFinalBtn.addEventListener('click', () => {
        finalModal.classList.add('hidden');
        unlockScroll();
    });

    stackImages.forEach(img => {
        img.addEventListener('click', () => {
            if (img.classList.contains('slide-out')) return;
            
            img.classList.add('slide-out');
            swipedCount++;

            // If all images are swiped, hide the container and hint to remove white space
            if (swipedCount === stackImages.length) {
                setTimeout(() => {
                    stackContainer.classList.add('hidden');
                    stackHint.classList.add('hidden');
                }, 600); // Wait for last animation to finish
            }
        });
    });
});
