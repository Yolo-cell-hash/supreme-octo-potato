document.addEventListener('DOMContentLoaded', () => {
    // Generate scattered background shapes
    const shapes = ['❤️', '💄', '💋', '💅', '🌸', '🧸', '🎀', '✨', '💖', '🥰'];
    const bgContainer = document.getElementById('bg-container');
    const numShapes = 40;

    for (let i = 0; i < numShapes; i++) {
        const shape = document.createElement('div');
        shape.classList.add('floating-shape');
        shape.innerText = shapes[Math.floor(Math.random() * shapes.length)];

        const size = Math.random() * 1.5 + 1; // 1rem to 2.5rem
        const left = Math.random() * 100; // 0 to 100vw
        const duration = Math.random() * 15 + 10; // 10s to 25s
        const delay = Math.random() * -20; // negative delay

        shape.style.fontSize = `${size}rem`;
        shape.style.left = `${left}vw`;
        shape.style.animationDuration = `${duration}s`;
        shape.style.animationDelay = `${delay}s`;

        bgContainer.appendChild(shape);
    }

    // Puzzle Hunt Data
    const quizData = [
        {
            question: "1. What do I call you most commonly?",
            options: ["Baby", "Cupcake", "Angel", "Babe"],
            answerIndex: 0,
            image: "/Users/jaykeer/.gemini/antigravity-ide/brain/f46344dd-40d2-474c-b0ed-652055ba2cef/q1_success_1782139353517.png",
            message: "Aww, my cute little baby! ❤️",
            optionVideos: {
                0: "assets/videos/gardengarden.mp4"
            }
        },
        {
            question: "2. What is your goto line when I say something cheesy?",
            options: ["Awww", "Chal chal", "Ja chal", "Maar khayega"],
            answerIndex: 3,
            image: "/Users/jaykeer/.gemini/antigravity-ide/brain/f46344dd-40d2-474c-b0ed-652055ba2cef/q2_success_1782139365493.png",
            message: "Haha, always threatening to beat me up! But I love your sass 👻",
            optionVideos: {
                3: "assets/videos/marbnaiskta.mp4"
            }
        },
        {
            question: "3. What is your goto thing to do when we meet?",
            options: ["Kiss me", "Bite me", "Hug me", "Beat me"],
            answerIndex: 1,
            image: "/Users/jaykeer/.gemini/antigravity-ide/brain/f46344dd-40d2-474c-b0ed-652055ba2cef/q3_success_1782139444076.png",
            message: "My little vampire! You always leave a mark! 🧛‍♀️🥰",
            optionVideos: {
                0: "assets/videos/you_what.mp4",
                1: "assets/videos/bite.mp4",
                2: "assets/videos/you_what.mp4",
                3: "assets/videos/you_what.mp4"
            }
        },
        {
            question: "4. What is one thing you so desparately want me to do?",
            options: ["Pick you in my arms", "Take you on a dinner date", "Plan a date w you", "1 lakh -"],
            answerIndex: 3,
            image: "/Users/jaykeer/.gemini/antigravity-ide/brain/f46344dd-40d2-474c-b0ed-652055ba2cef/q3_success_1782139444076.png",
            message: "Mere 9 Lakh se cut krlena! 😂❤️",
            optionVideos: {
                0: "assets/videos/merigaltihai.mp4",
                1: "assets/videos/merigaltihai.mp4",
                2: "assets/videos/merigaltihai.mp4",
                3: "assets/videos/nai.mp4"
            }
        },
        {
            question: "5. What did you feel about me after our first date?",
            options: ["He's cute", "He's hot", "He's tall", "Ye to kaafi politest person hai"],
            answerIndex: 3,
            image: ["assets/images/animated_2.jpeg", "assets/images/animated_3.jpeg"],
            message: "You thought I was polite? Just wait until you really know me! 😈",
            optionVideos: {
                0: "assets/videos/kiss.mp4",
                1: "assets/videos/kiss.mp4",
                2: "assets/videos/kiss.mp4",
                3: "assets/videos/laugh.mp4"
            }
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;

    // Elements
    const hero = document.getElementById('hero');
    const exploreBtn = document.getElementById('exploreBtn');

    const quizSection = document.getElementById('quiz-section');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');

    const successSection = document.getElementById('success-section');
    const successImage = document.getElementById('success-image');
    const successMessage = document.getElementById('success-message');
    const nextBtn = document.getElementById('nextBtn');

    const gallerySection = document.getElementById('gallery');

    const videoModal = document.getElementById('video-modal');
    const wrongAnswerVideo = document.getElementById('wrong-answer-video');
    const closeVideoBtn = document.getElementById('close-video-btn');

    // Start Puzzle Hunt
    exploreBtn.addEventListener('click', () => {
        hero.classList.add('hidden');
        loadQuestion();
        quizSection.classList.remove('hidden');
    });

    function loadQuestion() {
        const currentQ = quizData[currentQuestionIndex];
        questionText.innerText = currentQ.question;
        optionsContainer.innerHTML = '';

        currentQ.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.classList.add('option-btn');
            btn.innerText = opt;
            btn.addEventListener('click', () => checkAnswer(index, btn));
            optionsContainer.appendChild(btn);
        });
    }

    function moveToNextQuestion() {
        quizSection.classList.add('hidden');
        successSection.classList.add('hidden');
        currentQuestionIndex++;

        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
            quizSection.classList.remove('hidden');
        } else {
            // End of quiz, show final gallery
            document.getElementById('final-score').innerText = score;
            gallerySection.classList.remove('hidden');
            setTimeout(() => {
                gallerySection.scrollIntoView({ behavior: 'smooth' });
            }, 100);
            createConfetti(); // Final big celebration
        }
    }

    function checkAnswer(selectedIndex, btnElement) {
        const currentQ = quizData[currentQuestionIndex];
        const isCorrect = (selectedIndex === currentQ.answerIndex);

        if (isCorrect) score++;

        const buttons = optionsContainer.querySelectorAll('.option-btn');
        buttons.forEach(btn => btn.disabled = true);

        let videoToPlay = null;
        if (currentQ.optionVideos && currentQ.optionVideos[selectedIndex]) {
            videoToPlay = currentQ.optionVideos[selectedIndex];
        } else if (!isCorrect) {
            // Default wrong answer video
            videoToPlay = "assets/videos/whatareyoutalkingabout.mp4";
        }

        if (videoToPlay) {
            wrongAnswerVideo.dataset.isCorrect = isCorrect;

            if (!isCorrect) {
                btnElement.classList.add('wrong');
            }

            // Show and play video
            setTimeout(() => {
                videoModal.classList.remove('hidden');
                wrongAnswerVideo.src = videoToPlay;
                wrongAnswerVideo.currentTime = 0;
                wrongAnswerVideo.play().catch(e => console.log("Video autoplay blocked", e));
            }, 500);
            return;
        }

        // If no video to play
        if (isCorrect) {
            showSuccessScreen(currentQ);
        } else {
            btnElement.classList.add('wrong');
            setTimeout(moveToNextQuestion, 1000);
        }
    }

    function showSuccessScreen(currentQ) {
        createConfetti();
        quizSection.classList.add('hidden');
        // image can be a single src or an array of srcs
        const imgs = Array.isArray(currentQ.image) ? currentQ.image : [currentQ.image];
        const container = document.querySelector('.success-image-container');
        container.innerHTML = imgs
            .map(src => `<img src="${src}" alt="Our memory" draggable="false">`)
            .join('');
        successMessage.innerText = currentQ.message;
        successSection.classList.remove('hidden');
    }

    nextBtn.addEventListener('click', moveToNextQuestion);

    // Close video modal
    function closeVideo() {
        if (videoModal.classList.contains('hidden')) return;
        videoModal.classList.add('hidden');
        wrongAnswerVideo.pause();
        wrongAnswerVideo.currentTime = 0;

        if (wrongAnswerVideo.dataset.isCorrect === "true") {
            showSuccessScreen(quizData[currentQuestionIndex]);
            wrongAnswerVideo.dataset.isCorrect = "false";
        } else {
            moveToNextQuestion();
        }
    }

    closeVideoBtn.addEventListener('click', closeVideo);

    // Optional: close when video ends naturally
    wrongAnswerVideo.addEventListener('ended', closeVideo);

    // ===== HINGE-STYLE CARD STACK =====
    const cardImages = [
        { src: "assets/images/1", caption: "Us ❤️", sub: "Where it all began" },
        { src: "assets/images/2.jpeg", caption: "My favourite person 🥰", sub: "Always & forever" },
        { src: "assets/images/3.jpeg", caption: "This smile 😍", sub: "Makes my whole day" },
        { src: "assets/images/4.jpeg", caption: "Together 💕", sub: "You & me against the world" },
        { src: "assets/images/5.jpeg", caption: "Memories 🌸", sub: "Every moment counts" },
        { src: "assets/images/6.jpeg", caption: "My baby 🧸", sub: "Can't get enough of you" },
        { src: "assets/images/7.jpeg", caption: "Adventures ✨", sub: "More to come!" },
        { src: "assets/images/8.jpeg", caption: "You & Me 💖", sub: "My happy place" },
        { src: "assets/images/9.jpeg", caption: "Forever vibes 🌙", sub: "Wouldn't change a thing" },
        { src: "assets/images/10.jpeg", caption: "Happy Birthday Baby! 🎂", sub: "21 looks good on you" },
    ];

    function initCardStack() {
        const stack = document.getElementById('card-stack');
        if (!stack) return;
        stack.innerHTML = '';

        // Render cards in reverse so the first is on top
        cardImages.slice().reverse().forEach((card, reverseIndex) => {
            const i = cardImages.length - 1 - reverseIndex;
            const el = document.createElement('div');
            el.classList.add('swipe-card');
            el.style.zIndex = cardImages.length - reverseIndex;

            // Stacking effect: cards behind are slightly smaller and offset down
            const behindOffset = reverseIndex;
            if (behindOffset > 0 && behindOffset <= 2) {
                el.style.transform = `scale(${1 - behindOffset * 0.04}) translateY(${behindOffset * 12}px)`;
                el.style.opacity = 1 - behindOffset * 0.15;
            } else if (behindOffset > 2) {
                el.style.transform = `scale(0.92) translateY(24px)`;
                el.style.opacity = 0;
            }

            el.innerHTML = `
                <img src="${card.src}" alt="${card.caption}" draggable="false">
                <div class="card-caption">
                    ${card.caption}
                    <span>${card.sub}</span>
                </div>
            `;
            stack.appendChild(el);
        });
    }

    // ===== GLOBAL DRAG HANDLER =====
    let dragState = { isDragging: false, startX: 0, startY: 0, currentX: 0, currentY: 0, card: null, stack: null };

    function getTopCard(stack) {
        const cards = stack.querySelectorAll('.swipe-card');
        // DOM index 0 is the visually top card (highest z-index, no offset)
        return cards.length > 0 ? cards[0] : null;
    }

    function onDragStart(e) {
        const stack = document.getElementById('card-stack');
        if (!stack) return;
        const topCard = getTopCard(stack);
        if (!topCard) return;
        // Only start drag if the event target is inside the top card
        if (!topCard.contains(e.target)) return;

        dragState.isDragging = true;
        dragState.card = topCard;
        dragState.stack = stack;
        const point = e.touches ? e.touches[0] : e;
        dragState.startX = point.clientX;
        dragState.startY = point.clientY;
        dragState.currentX = 0;
        dragState.currentY = 0;
        topCard.style.transition = 'none';
    }

    function onDragMove(e) {
        if (!dragState.isDragging || !dragState.card) return;
        const point = e.touches ? e.touches[0] : e;
        dragState.currentX = point.clientX - dragState.startX;
        dragState.currentY = point.clientY - dragState.startY;
        const rotation = dragState.currentX * 0.08;
        dragState.card.style.transform = `translate(${dragState.currentX}px, ${dragState.currentY}px) rotate(${rotation}deg)`;
    }

    function onDragEnd() {
        if (!dragState.isDragging || !dragState.card) return;
        dragState.isDragging = false;

        const card = dragState.card;
        const stack = dragState.stack;
        const cx = dragState.currentX;
        const cy = dragState.currentY;
        const threshold = 100;
        const distance = Math.sqrt(cx * cx + cy * cy);

        if (distance > threshold) {
            // Fly off
            const flyX = cx * 4;
            const flyY = cy * 4;
            const flyRot = cx * 0.3;
            card.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
            card.style.transform = `translate(${flyX}px, ${flyY}px) rotate(${flyRot}deg)`;
            card.style.opacity = '0';

            setTimeout(() => {
                card.remove();
                // Re-style remaining cards (DOM index 0 = top, matching initCardStack)
                const remaining = stack.querySelectorAll('.swipe-card');
                remaining.forEach((c, idx) => {
                    c.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
                    if (idx === 0) {
                        c.style.transform = '';
                        c.style.opacity = '1';
                    } else if (idx <= 2) {
                        c.style.transform = `scale(${1 - idx * 0.04}) translateY(${idx * 12}px)`;
                        c.style.opacity = `${1 - idx * 0.15}`;
                    } else {
                        c.style.transform = `scale(0.92) translateY(24px)`;
                        c.style.opacity = '0';
                    }
                });

                if (remaining.length === 0) {
                    stack.innerHTML = `
                        <div class="stack-empty">
                            <p>That's all our memories... for now! ❤️<br><span>More to come as we make them!</span></p>
                            <button type="button" class="restack-btn">↺ Restack cards</button>
                        </div>
                    `;
                    stack.querySelector('.restack-btn').addEventListener('click', initCardStack);
                }
            }, 400);
        } else {
            // Snap back
            card.style.transition = 'transform 0.4s cubic-bezier(.175,.885,.32,1.275)';
            card.style.transform = '';
        }

        dragState.card = null;
        dragState.stack = null;
        dragState.currentX = 0;
        dragState.currentY = 0;
    }

    // Attach global listeners ONCE
    document.addEventListener('mousedown', onDragStart);
    document.addEventListener('mousemove', onDragMove);
    document.addEventListener('mouseup', onDragEnd);
    document.addEventListener('touchstart', onDragStart, { passive: true });
    document.addEventListener('touchmove', onDragMove, { passive: true });
    document.addEventListener('touchend', onDragEnd);

    // ===== 21 REASONS I LOVE YOU =====
    // ✏️ Edit these 21 lines to make them yours — keep them short & sweet.
    const reasons = [
        "The way you try to suppress your laughter but fail miserably",
        "The way you see me, really see me",
        "How you call me out when I'm being cheesy",
        "Your little vampire bites on me🧛‍♀️",
        "The way you say 'maar khayega' 😂",
        "How safe you feel whenever you're with me",
        "Your sass and your softness, both",
        "The way you look at me",
        "Every outing is better with you",
        "Your hugs I never want those to end",
        "How you make my ordinary days special",
        "The way you rest your head on my shoulder",
        "The way you pinch me when I'm being a menace",
        "How you always know what I need",
        "Your stubborn, beautiful heart",
        "Late-night talks that never get boring",
        "The way you look into my eyes and smile",
        "How proud I am to call you mine",
        "Your dreams, and how big they are",
        "That you choose me, every single day",
        "Just… you. All of you. ❤️"
    ];

    function initReasons() {
        const grid = document.getElementById('reasons-grid');
        if (!grid) return;
        grid.innerHTML = '';
        reasons.forEach((reason, i) => {
            const card = document.createElement('div');
            card.classList.add('reason-card');
            card.innerHTML = `
                <div class="reason-card-inner">
                    <div class="reason-front">
                        <span class="heart">💖</span>
                        <span class="num">#${i + 1}</span>
                    </div>
                    <div class="reason-back">${reason}</div>
                </div>
            `;
            card.addEventListener('click', () => card.classList.toggle('flipped'));
            grid.appendChild(card);
        });
    }

    // ===== TYPEWRITER LOVE LETTER =====
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

    // ✏️ Your letter — each array item is one paragraph. Edit freely.
    const letterParagraphs = [
        `From the moment i swipped right on you on hinge till this date I have never regretted any part of it. I know our story is a bit "unique" to say the least but we have our own moments and our little world where we both are happy and I just hope that this stays the same forever and ever.`,
        `I look forward to every date we plan on meeting just like it is our first. I remember seeing you on our first date in that orange tank top and I was like God is she real, and well spoiler alert, you are indeed very real. But what stuck with me is that it was not a one time thing I felt that every time I saw you be it the second date, the third date and so on even till the last date we met a few days back. That isn't something of mere attraction, that is a bond, a bond of more than just "I like you" or "I adore you". Even while making this website for you, I couldn't help but smile back at every photo of ours, the way we smile, the way we just "exist" and be happy in each other's company is what gets to me, ofcourse in a healthy way. Just look at our smiles, those smiles reflect genuine happiness and with you, I'm genuinely happy, in my most truest and vulnerable form.`,
        `So when I say I'm proud to have you, when I kiss your head, I mean all these things that I don't verbalise, that I don't ... speak, but I mean it all, and so much more to you. You're my girlfriend Khushboo and nothing would be a bigger privilege than that to me, to be the guy you feel safe to open upto, to be the guy you wanna curl upto, to be the guy you wanna bite hard, and just so you know - i plan to stay with you. It's you and me, against the world. Happy 21st baby.`
    ];
    const letterSignature = "Forever yours,\n— Jay ❤️";

    function initLetter() {
        const section = document.getElementById('letter-section');
        const body = document.getElementById('letter-body');
        const sign = document.getElementById('letter-sign');
        const skipHint = document.getElementById('letter-skip-hint');
        if (!section || !body) return;

        const fullText = letterParagraphs.join('\n\n');
        let started = false;
        let skip = false;
        let finished = false;

        function reveal() {
            if (finished) return;
            finished = true;
            body.textContent = fullText;
            sign.textContent = letterSignature;
            sign.classList.add('show');
            if (skipHint) skipHint.classList.add('hidden');
        }

        async function typeLetter() {
            body.textContent = '';
            const caret = document.createElement('span');
            caret.className = 'cursor';
            caret.textContent = '|';
            body.appendChild(caret);

            for (let p = 0; p < letterParagraphs.length; p++) {
                const para = letterParagraphs[p];
                for (let ci = 0; ci < para.length; ci++) {
                    if (skip) { reveal(); return; }
                    caret.insertAdjacentText('beforebegin', para[ci]);
                    await sleep(16);
                }
                if (p < letterParagraphs.length - 1) {
                    if (skip) { reveal(); return; }
                    caret.insertAdjacentText('beforebegin', '\n\n');
                    await sleep(320);
                }
            }
            caret.remove();
            reveal();
        }

        // Tap anywhere on the letter to reveal it all instantly
        section.addEventListener('click', () => {
            if (started && !finished) skip = true;
        });

        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !started) {
                    started = true;
                    if (skipHint) skipHint.classList.remove('hidden');
                    typeLetter();
                    obs.disconnect();
                }
            });
        }, { threshold: 0.12 });
        obs.observe(section);
    }

    // Initialize cards when gallery becomes visible
    const galleryObserver = new MutationObserver(() => {
        if (!gallerySection.classList.contains('hidden')) {
            initCardStack();
            initReasons();
            initLetter();
            galleryObserver.disconnect();
        }
    });
    galleryObserver.observe(gallerySection, { attributes: true, attributeFilter: ['class'] });
});

function createConfetti() {
    const colors = ['#ffffff', '#ff7eb3', '#ff758c'];

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';

        document.body.appendChild(confetti);

        const animation = confetti.animate([
            { transform: `translate3d(0,0,0) rotate(0deg)`, opacity: 1 },
            { transform: `translate3d(${Math.random() * 200 - 100}px, 100vh, 0) rotate(${Math.random() * 720}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 2000 + 1000,
            easing: 'cubic-bezier(.37,0,.63,1)'
        });

        animation.onfinish = () => confetti.remove();
    }
}
