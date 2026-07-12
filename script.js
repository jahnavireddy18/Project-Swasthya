// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. Preloader & Scroll Progress
       ========================================== */
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        preloader.classList.add('hide');
    });
    // Fallback: hide preloader after 2 seconds anyway
    setTimeout(() => {
        if (!preloader.classList.contains('hide')) {
            preloader.classList.add('hide');
        }
    }, 2000);

    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = scrollPercent + '%';
    });

    /* ==========================================
       2. Navigation Header & Mobile Menu
       ========================================== */
    const header = document.querySelector('.navbar-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const icon = mobileMenuBtn.querySelector('i');
        if (navMenu.classList.contains('open')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close mobile menu when links are clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            mobileMenuBtn.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    /* ==========================================
       3. Theme Toggle (Light / Dark Mode)
       ========================================== */
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check local storage for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.className = savedTheme;
        updateThemeIcon(savedTheme);
    } else {
        // Default is light-mode
        body.classList.add('light-mode');
        updateThemeIcon('light-mode');
    }

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.classList.replace('light-mode', 'dark-mode');
            localStorage.setItem('theme', 'dark-mode');
            updateThemeIcon('dark-mode');
        } else {
            body.classList.replace('dark-mode', 'light-mode');
            localStorage.setItem('theme', 'light-mode');
            updateThemeIcon('light-mode');
        }
    });

    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        if (theme === 'dark-mode') {
            icon.className = 'fa-solid fa-sun';
        } else {
            icon.className = 'fa-solid fa-moon';
        }
    }

    /* ==========================================
       4. Scroll Reveal & Counter Animations
       ========================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const counterElements = document.querySelectorAll('.counter');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // Counter animation observer
    let countersAnimated = false;
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                animateCounters();
                countersAnimated = true;
            }
        });
    }, { threshold: 0.2 });

    const aboutSection = document.getElementById('about');
    if (aboutSection) {
        counterObserver.observe(aboutSection);
    }

    function animateCounters() {
        counterElements.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const duration = 1500; // ms
            const stepTime = 15; // ms
            const totalSteps = duration / stepTime;
            const increment = target / totalSteps;
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.innerText = target % 1 === 0 ? target : target.toFixed(1);
                    clearInterval(timer);
                } else {
                    counter.innerText = target % 1 === 0 ? Math.floor(current) : current.toFixed(1);
                }
            }, stepTime);
        });
    }

    /* ==========================================
       5. Disease Prevention Accordion Cards
       ========================================== */
    const preventionCards = document.querySelectorAll('.prevention-card');
    
    preventionCards.forEach(card => {
        const headerBlock = card.querySelector('.prevention-header');
        headerBlock.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Check if it's already active
            const isActive = card.classList.contains('active');
            
            // Close all cards
            preventionCards.forEach(c => c.classList.remove('active'));
            
            // If the card wasn't active, activate it
            if (!isActive) {
                card.classList.add('active');
            }
        });
    });

    /* ==========================================
       6. Interactive Handwashing Guide Timer
       ========================================== */
    const timerStartBtn = document.getElementById('timer-start');
    const timerResetBtn = document.getElementById('timer-reset');
    const countdownNumber = document.getElementById('countdown-number');
    const timerBar = document.getElementById('timer-bar');
    const successNotification = document.getElementById('success-notification');
    
    let timerDuration = 20; // 20 seconds WHO requirement
    let timeLeft = timerDuration;
    let timerInterval = null;
    let isTimerRunning = false;
    const circumference = 2 * Math.PI * 85; // ~534

    // Initial state
    timerBar.style.strokeDasharray = circumference;
    timerBar.style.strokeDashoffset = 0;

    function updateTimerProgress() {
        const offset = circumference - (timeLeft / timerDuration) * circumference;
        timerBar.style.strokeDashoffset = offset;
        countdownNumber.textContent = timeLeft;
    }

    function startTimer() {
        if (isTimerRunning) return;
        isTimerRunning = true;
        timerStartBtn.innerHTML = 'Pause <i class="fa-solid fa-pause"></i>';
        successNotification.classList.add('hide');

        timerInterval = setInterval(() => {
            timeLeft--;
            updateTimerProgress();
            
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                isTimerRunning = false;
                timerStartBtn.innerHTML = 'Start <i class="fa-solid fa-play"></i>';
                successNotification.classList.remove('hide');
                triggerConfetti();
                timeLeft = timerDuration;
            }
        }, 1000);
    }

    function pauseTimer() {
        clearInterval(timerInterval);
        isTimerRunning = false;
        timerStartBtn.innerHTML = 'Resume <i class="fa-solid fa-play"></i>';
    }

    function resetTimer() {
        clearInterval(timerInterval);
        isTimerRunning = false;
        timeLeft = timerDuration;
        updateTimerProgress();
        timerStartBtn.innerHTML = 'Start <i class="fa-solid fa-play"></i>';
        successNotification.classList.add('hide');
    }

    timerStartBtn.addEventListener('click', () => {
        if (isTimerRunning) {
            pauseTimer();
        } else {
            startTimer();
        }
    });

    timerResetBtn.addEventListener('click', resetTimer);

    // Handwashing Steps List
    const handwashingSteps = [
        {
            num: 1,
            title: "Rub hands palm to palm",
            icon: "fa-hands-bubbles",
            instruction: "Wet hands with clean water, apply plenty of soap, and rub your palms together in a circular motion to create rich lather."
        },
        {
            num: 2,
            title: "Rub the back of each hand",
            icon: "fa-hands-bubbles",
            instruction: "Place your right palm over the back of your left hand, interlace your fingers, and rub. Switch hands and repeat."
        },
        {
            num: 3,
            title: "Rub palm to palm with interlaced fingers",
            icon: "fa-hands-bubbles",
            instruction: "Face your palms together, interlock your fingers, and rub back and forth to clean the crevices between your fingers."
        },
        {
            num: 4,
            title: "Rub the backs of fingers",
            icon: "fa-hands-holding-hand",
            instruction: "Lock the backs of your fingers against the opposing palms. Rub side to side, cleaning the knuckles."
        },
        {
            num: 5,
            title: "Clasp and rub the thumbs rotationally",
            icon: "fa-hands-holding-hand",
            instruction: "Clasp your left thumb with your right palm and rub in a rotational motion. Switch thumbs and repeat."
        },
        {
            num: 6,
            title: "Rub fingertips in palms rotationally",
            icon: "fa-hands-bubbles",
            instruction: "Clasp the fingertips of your right hand together and rub them rotationally in your left palm. Swap hands and repeat."
        },
        {
            num: 7,
            title: "Rub wrists rotationally, rinse & dry",
            icon: "fa-hands-holding-hand",
            instruction: "Grip your left wrist with your right hand and rub rotationally. Repeat for the other wrist. Thoroughly rinse with clean water and dry with a clean towel."
        }
    ];

    let currentStep = 0;
    const stepCard = document.getElementById('step-card');
    const currentStepNum = document.getElementById('current-step-num');
    const stepTitle = document.getElementById('step-title');
    const stepIcon = document.getElementById('step-icon');
    const stepInstruction = document.getElementById('step-instruction');
    const prevStepBtn = document.getElementById('prev-step');
    const nextStepBtn = document.getElementById('next-step');
    const stepDotsContainer = document.getElementById('step-dots');

    // Generate Dots
    handwashingSteps.forEach((step, idx) => {
        const dot = document.createElement('div');
        dot.className = `dot ${idx === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => showStep(idx));
        stepDotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function showStep(index) {
        currentStep = index;
        const step = handwashingSteps[currentStep];
        
        // Update Card Details
        currentStepNum.textContent = step.num;
        stepTitle.textContent = step.title;
        stepIcon.className = `fa-solid ${step.icon} step-animation-icon`;
        stepInstruction.textContent = step.instruction;
        
        // Update Dots
        dots.forEach((dot, idx) => {
            if (idx === currentStep) dot.classList.add('active');
            else dot.classList.remove('active');
        });

        // Update Buttons
        prevStepBtn.disabled = currentStep === 0;
        nextStepBtn.disabled = currentStep === handwashingSteps.length - 1;
    }

    prevStepBtn.addEventListener('click', () => {
        if (currentStep > 0) showStep(currentStep - 1);
    });

    nextStepBtn.addEventListener('click', () => {
        if (currentStep < handwashingSteps.length - 1) showStep(currentStep + 1);
    });

    /* ==========================================
       7. Health Calculators (BMI & Water)
       ========================================== */
    
    // BMI Logic
    const calcBmiBtn = document.getElementById('calculate-bmi');
    const bmiResultCard = document.getElementById('bmi-result-card');
    const bmiVal = document.getElementById('bmi-val');
    const bmiCat = document.getElementById('bmi-cat');
    const bmiFeedback = document.getElementById('bmi-feedback');

    calcBmiBtn.addEventListener('click', () => {
        const weight = parseFloat(document.getElementById('bmi-weight').value);
        const height = parseFloat(document.getElementById('bmi-height').value);

        if (!weight || !height || weight <= 0 || height <= 0) {
            alert('Please enter valid height and weight values.');
            return;
        }

        // Calculation: height in meters
        const heightM = height / 100;
        const bmi = weight / (heightM * heightM);
        const bmiFixed = bmi.toFixed(1);

        bmiVal.textContent = bmiFixed;
        bmiResultCard.classList.remove('hide');

        let category = '';
        let feedback = '';

        if (bmi < 18.5) {
            category = 'Underweight';
            feedback = 'Consider consulting a nutritionist to build a plan for healthily gaining weight. Focus on nutrient-rich meals and muscle building exercises.';
        } else if (bmi >= 18.5 && bmi < 24.9) {
            category = 'Normal Weight';
            feedback = 'Great job! Your weight is in a healthy range. Continue eating balanced whole meals, staying active, and getting adequate rest.';
        } else if (bmi >= 25 && bmi < 29.9) {
            category = 'Overweight';
            feedback = 'Adopting structured physical activities (150 mins/week) and focusing on dietary fiber and portion control can help support health goals.';
        } else {
            category = 'Obese';
            feedback = 'We recommend speaking with a healthcare professional to identify manageable diet, exercise, and lifestyle adaptations for your heart and joints.';
        }

        bmiCat.textContent = category;
        bmiFeedback.textContent = feedback;
    });

    // Water Intake Logic
    const calcWaterBtn = document.getElementById('calculate-water');
    const waterResultCard = document.getElementById('water-result-card');
    const waterVal = document.getElementById('water-val');
    const waterFeedback = document.getElementById('water-feedback');

    calcWaterBtn.addEventListener('click', () => {
        const weight = parseFloat(document.getElementById('water-weight').value);

        if (!weight || weight <= 0) {
            alert('Please enter a valid weight.');
            return;
        }

        // standard target rule: 35ml per kg of body weight
        const waterLiters = (weight * 0.035).toFixed(1);

        waterVal.textContent = waterLiters;
        waterResultCard.classList.remove('hide');

        const hydrationTips = `Hydration Goal: ${waterLiters} Liters. Tips: Drink a glass immediately when waking up. Carry a reusable bottle with you. Eat water-rich foods like cucumber or watermelon. Drink additional water if exercising.`;
        waterFeedback.textContent = hydrationTips;
    });

    /* ==========================================
       8. Daily Healthy Habits Tracker
       ========================================== */
    const checkboxes = document.querySelectorAll('.habit-checkbox');
    const progressBar = document.getElementById('habit-progress-bar');
    const percentText = document.getElementById('habit-percent');
    const resetHabitsBtn = document.getElementById('reset-habits');
    const trackerMessage = document.getElementById('tracker-message');

    // Load state from local storage
    let habitState = JSON.parse(localStorage.getItem('habitProgress')) || Array(checkboxes.length).fill(false);

    // Initial setup
    checkboxes.forEach((cb, idx) => {
        cb.checked = habitState[idx];
        cb.addEventListener('change', () => {
            habitState[idx] = cb.checked;
            localStorage.setItem('habitProgress', JSON.stringify(habitState));
            updateHabitProgress();
        });
    });

    function updateHabitProgress() {
        const checkedCount = habitState.filter(Boolean).length;
        const percent = Math.round((checkedCount / checkboxes.length) * 100);
        
        progressBar.style.width = percent + '%';
        percentText.textContent = percent + '%';

        if (percent === 100) {
            trackerMessage.innerHTML = '🎉 Excellent! All daily healthy habits completed!';
            triggerConfetti();
        } else if (percent >= 50) {
            trackerMessage.textContent = 'Keep it up! You are halfway through your daily wellness goals.';
        } else if (percent > 0) {
            trackerMessage.textContent = 'Good start. Continue checked off items as you perform them.';
        } else {
            trackerMessage.textContent = 'Keep going! Clean habits sustain a healthy mind and body.';
        }
    }

    updateHabitProgress();

    resetHabitsBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear your daily tracking data?')) {
            habitState = Array(checkboxes.length).fill(false);
            localStorage.setItem('habitProgress', JSON.stringify(habitState));
            checkboxes.forEach((cb, idx) => {
                cb.checked = false;
            });
            updateHabitProgress();
        }
    });

    /* ==========================================
       9. Health Quiz Logic
       ========================================== */
    const quizQuestions = [
        {
            q: "Which Sustainable Development Goal (SDG) specifically focuses on ensuring healthy lives and promoting well-being for all?",
            options: ["SDG 1: No Poverty", "SDG 3: Good Health & Well-being", "SDG 6: Clean Water & Sanitation", "SDG 13: Climate Action"],
            answer: 1,
            explanation: "SDG 3 stands for Good Health and Well-being, setting targets to address healthcare gaps, maternal mortality, and communicable outbreaks."
        },
        {
            q: "According to WHO recommendations, how long should you rub your hands with soap during handwashing?",
            options: ["At least 5 seconds", "At least 10 seconds", "At least 20 seconds", "At least 1 minute"],
            answer: 2,
            explanation: "Lathering and scrubbing hands for at least 20 seconds is necessary to break down virus outer coats and remove bacterial microbes."
        },
        {
            q: "Which pathogen is responsible for spreading Dengue?",
            options: ["Dengue Virus, via Anopheles mosquito", "Dengue Virus, via Aedes mosquito", "Salmonella bacteria", "Plasmodium parasite"],
            answer: 1,
            explanation: "Dengue is a viral infection transmitted to humans through the bites of infected female Aedes aegypti mosquitoes."
        },
        {
            q: "How is Cholera primarily transmitted?",
            options: ["Through airborne respiratory droplets", "Through contaminated food or drinking water", "Through direct physical contact with skin", "Through soil exposure"],
            answer: 1,
            explanation: "Cholera is an acute diarrheal infection caused by ingestion of food or water contaminated with Vibrio cholerae bacteria."
        },
        {
            q: "What is the primary first-aid recommendation for someone suffering from acute diarrhea or cholera?",
            options: ["Give high-dose pain relievers", "Administer Oral Rehydration Salts (ORS) solution", "Encourage immediately eating large solid meals", "Restrict all water intake"],
            answer: 1,
            explanation: "ORS replaces lost fluids and key electrolytes rapidly, preventing life-threatening dehydration from severe diarrheal conditions."
        },
        {
            q: "Which of the following is NOT classified under personal hygiene practices?",
            options: ["Trimming finger and toenails", "Brushing teeth twice daily", "Disposing of organic household waste in garden pits", "Washing clothes regularly"],
            answer: 2,
            explanation: "Disposing of organic household waste falls under environmental sanitation/hygiene rather than personal hygiene."
        },
        {
            q: "What does a BMI (Body Mass Index) score of 27.2 indicate?",
            options: ["Underweight", "Normal weight", "Overweight", "Obese"],
            answer: 2,
            explanation: "BMI values between 25 and 29.9 fall into the Overweight category under standard WHO classification."
        },
        {
            q: "Which mosquito-borne disease is caused by a Plasmodium parasite?",
            options: ["Malaria", "Dengue", "Chikungunya", "Zika Virus"],
            answer: 0,
            explanation: "Malaria is a life-threatening disease caused by Plasmodium parasites transmitted through the bites of infected female Anopheles mosquitoes."
        },
        {
            q: "What is the primary mode of protection against airborne diseases like COVID-19?",
            options: ["Washing food before consumption", "Wearing high-filtration face masks", "Avoiding contaminated river water", "Sleeping under insecticide nets"],
            answer: 1,
            explanation: "Face masks block respiratory droplets and aerosol particles carrying airborne viruses from entering the nasal/oral passages."
        },
        {
            q: "To build a healthy lifestyle, what is the recommended minimum duration of moderate physical activity for adults per day?",
            options: ["5 minutes", "30 minutes", "2 hours", "4 hours"],
            answer: 1,
            explanation: "The WHO recommends adults do at least 30 minutes of moderate-intensity physical activity daily to support cardiovascular and metabolic health."
        }
    ];

    let currentQIdx = 0;
    let score = 0;

    const quizStartScreen = document.getElementById('quiz-start-screen');
    const quizActiveScreen = document.getElementById('quiz-active-screen');
    const quizEndScreen = document.getElementById('quiz-end-screen');

    const startQuizBtn = document.getElementById('start-quiz-btn');
    const restartQuizBtn = document.getElementById('restart-quiz-btn');
    const printCertBtn = document.getElementById('print-cert-btn');

    const qCurrentSpan = document.getElementById('q-current');
    const qScoreSpan = document.getElementById('q-score');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const explanationContainer = document.getElementById('explanation-container');
    const explanationStatus = document.getElementById('explanation-status');
    const explanationText = document.getElementById('explanation-text');
    const nextQuestionBtn = document.getElementById('next-question-btn');
    const quizProgressFill = document.getElementById('quiz-progress-fill');
    const certScoreVal = document.getElementById('cert-score-val');
    const certDate = document.getElementById('cert-date');

    startQuizBtn.addEventListener('click', startQuiz);
    restartQuizBtn.addEventListener('click', startQuiz);

    function startQuiz() {
        currentQIdx = 0;
        score = 0;
        quizStartScreen.classList.add('hide');
        quizEndScreen.classList.add('hide');
        quizActiveScreen.classList.remove('hide');
        loadQuestion();
    }

    function loadQuestion() {
        explanationContainer.classList.add('hide');
        optionsContainer.innerHTML = '';
        
        const qData = quizQuestions[currentQIdx];
        questionText.textContent = qData.q;
        qCurrentSpan.textContent = currentQIdx + 1;
        qScoreSpan.textContent = score;

        // Progress bar fill
        const progressPercent = ((currentQIdx + 1) / quizQuestions.length) * 100;
        quizProgressFill.style.width = progressPercent + '%';

        qData.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerHTML = `<span class="opt-bullet">${String.fromCharCode(65 + idx)}.</span> <span class="opt-text">${opt}</span>`;
            btn.addEventListener('click', () => selectOption(idx, btn));
            optionsContainer.appendChild(btn);
        });
    }

    function selectOption(selectedIdx, clickedBtn) {
        const qData = quizQuestions[currentQIdx];
        const allOptionBtns = optionsContainer.querySelectorAll('.option-btn');
        
        // Disable all buttons to freeze selections
        allOptionBtns.forEach(btn => btn.disabled = true);

        if (selectedIdx === qData.answer) {
            clickedBtn.classList.add('correct');
            score++;
            qScoreSpan.textContent = score;
            explanationStatus.textContent = 'Correct!';
            explanationStatus.className = 'status-correct';
        } else {
            clickedBtn.classList.add('wrong');
            // Highlight the correct one
            allOptionBtns[qData.answer].classList.add('correct');
            explanationStatus.textContent = 'Incorrect';
            explanationStatus.className = 'status-wrong';
        }

        explanationText.textContent = qData.explanation;
        explanationContainer.classList.remove('hide');
    }

    nextQuestionBtn.addEventListener('click', () => {
        currentQIdx++;
        if (currentQIdx < quizQuestions.length) {
            loadQuestion();
        } else {
            endQuiz();
        }
    });

    function endQuiz() {
        quizActiveScreen.classList.add('hide');
        quizEndScreen.classList.remove('hide');

        certScoreVal.textContent = `${score} / ${quizQuestions.length}`;
        
        // Format current date
        const today = new Date();
        const dateString = today.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        certDate.textContent = `Date: ${dateString}`;

        if (score >= 8) {
            triggerConfetti();
        }
    }

    printCertBtn.addEventListener('click', () => {
        window.print();
    });

    /* ==========================================
       10. Contact Feedback Form Validation
       ========================================== */
    const feedbackForm = document.getElementById('feedback-form');
    const formSuccessBox = document.getElementById('form-success-box');
    const viewFeedbackBtn = document.getElementById('view-feedback-btn');
    const feedbackModal = document.getElementById('feedback-modal');
    const closeFeedbackModal = document.getElementById('close-feedback-modal');
    const clearAllFeedbackBtn = document.getElementById('clear-all-feedback');
    const feedbackModalBody = document.getElementById('feedback-modal-body');

    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        
        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const subjectInput = document.getElementById('contact-subject');
        const messageInput = document.getElementById('contact-message');

        // Reset errors
        document.querySelectorAll('.input-group').forEach(grp => grp.classList.remove('invalid'));

        if (!nameInput.value.trim()) {
            nameInput.parentElement.classList.add('invalid');
            isValid = false;
        }

        if (!emailInput.value.trim() || !validateEmail(emailInput.value)) {
            emailInput.parentElement.classList.add('invalid');
            isValid = false;
        }

        if (!subjectInput.value.trim()) {
            subjectInput.parentElement.classList.add('invalid');
            isValid = false;
        }

        if (!messageInput.value.trim()) {
            messageInput.parentElement.classList.add('invalid');
            isValid = false;
        }

        if (isValid) {
            // Save feedback locally
            const newFeedback = {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                subject: subjectInput.value.trim(),
                message: messageInput.value.trim(),
                date: new Date().toLocaleString()
            };

            const existingFeedback = JSON.parse(localStorage.getItem('cspFeedback')) || [];
            existingFeedback.push(newFeedback);
            localStorage.setItem('cspFeedback', JSON.stringify(existingFeedback));

            // Loading state on submit button
            const submitBtn = feedbackForm.querySelector('button[type="submit"]');
            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

            // Submit via AJAX to Formspree
            fetch(feedbackForm.action, {
                method: 'POST',
                body: new FormData(feedbackForm),
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;

                feedbackForm.classList.add('hide');
                formSuccessBox.classList.remove('hide');

                // Reset fields
                nameInput.value = '';
                emailInput.value = '';
                subjectInput.value = '';
                messageInput.value = '';

                setTimeout(() => {
                    formSuccessBox.classList.add('hide');
                    feedbackForm.classList.remove('hide');
                }, 5000);
            })
            .catch(err => {
                console.warn('Formspree network request skipped or failed. Proceeding with local feedback display.', err);
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;

                feedbackForm.classList.add('hide');
                formSuccessBox.classList.remove('hide');

                nameInput.value = '';
                emailInput.value = '';
                subjectInput.value = '';
                messageInput.value = '';

                setTimeout(() => {
                    formSuccessBox.classList.add('hide');
                    feedbackForm.classList.remove('hide');
                }, 5000);
            });
        }
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email.toLowerCase());
    }

    // Load and render feedback
    function renderFeedbackList() {
        const feedbackList = JSON.parse(localStorage.getItem('cspFeedback')) || [];
        feedbackModalBody.innerHTML = '';

        if (feedbackList.length === 0) {
            feedbackModalBody.innerHTML = `<p style="text-align: center; color: var(--text-muted); padding: 20px;">No messages submitted yet. Use the feedback form to send a message.</p>`;
            return;
        }

        feedbackList.forEach(item => {
            const card = document.createElement('div');
            card.className = 'feedback-item-card';
            card.innerHTML = `
                <div class="feedback-item-header">
                    <span><strong>From:</strong> ${escapeHtml(item.name)} (${escapeHtml(item.email)})</span>
                    <span>${item.date}</span>
                </div>
                <div class="feedback-item-body">
                    <h4>Subject: ${escapeHtml(item.subject)}</h4>
                    <p>${escapeHtml(item.message)}</p>
                </div>
            `;
            feedbackModalBody.appendChild(card);
        });
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.innerText = text;
        return div.innerHTML;
    }

    // Modal control listeners
    viewFeedbackBtn.addEventListener('click', () => {
        renderFeedbackList();
        feedbackModal.classList.remove('hide');
    });

    closeFeedbackModal.addEventListener('click', () => {
        feedbackModal.classList.add('hide');
    });

    feedbackModal.addEventListener('click', (e) => {
        if (e.target === feedbackModal) {
            feedbackModal.classList.add('hide');
        }
    });

    clearAllFeedbackBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all submitted messages?')) {
            localStorage.removeItem('cspFeedback');
            renderFeedbackList();
        }
    });

    /* ==========================================
       11. Button Ripple Animation Effects
       ========================================== */
    const rippleButtons = document.querySelectorAll('.ripple');
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;
            
            const ripple = document.createElement('span');
            ripple.className = 'ripple-effect';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    /* ==========================================
       12. Self-Contained Canvas Confetti Effect
       ========================================== */
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    let confetti = [];
    let confettiAnimationId = null;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class ConfettiPiece {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * -canvas.height - 20;
            this.size = Math.random() * 8 + 6;
            this.color = ['#10b981', '#34d399', '#0284c7', '#38bdf8', '#f59e0b', '#ec4899', '#8b5cf6'][Math.floor(Math.random() * 7)];
            this.speedX = Math.random() * 3 - 1.5;
            this.speedY = Math.random() * 4 + 3;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 4 - 2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.rotation += this.rotationSpeed;
            if (this.y > canvas.height) {
                this.y = -20;
                this.x = Math.random() * canvas.width;
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x + this.size / 2, this.y + this.size / 2);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }

    function initConfetti() {
        confetti = [];
        for (let i = 0; i < 150; i++) {
            confetti.push(new ConfettiPiece());
        }
    }

    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let active = false;
        confetti.forEach(piece => {
            piece.update();
            piece.draw();
            if (piece.y > 0) active = true;
        });
        
        confettiAnimationId = requestAnimationFrame(animateConfetti);
    }

    function triggerConfetti() {
        if (confettiAnimationId) {
            cancelAnimationFrame(confettiAnimationId);
        }
        initConfetti();
        animateConfetti();
        
        // Stop animation after 4 seconds
        setTimeout(() => {
            cancelAnimationFrame(confettiAnimationId);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            confettiAnimationId = null;
        }, 4000);
    }

});

// Diet Plans Accordion Logic
document.addEventListener('DOMContentLoaded', () => {
    const dietCards = document.querySelectorAll('.diet-card');
    dietCards.forEach(card => {
        const header = card.querySelector('.diet-header');
        if (header) {
            header.addEventListener('click', () => {
                // Close all others (optional, you can remove this if you want multiple open)
                dietCards.forEach(c => {
                    if (c !== card) c.classList.remove('active');
                });
                // Toggle current
                card.classList.toggle('active');
            });
        }
    });
});
