// Quiz questions with scoring for frontend, backend, and fullstack
const questions = [
    {
        id: 1,
        category: "Visual & Design",
        question: "How do you feel about designing user interfaces and working with colors, layouts, and visual aesthetics?",
        options: [
            { text: "I love it! Creating beautiful, intuitive interfaces excites me", scores: { frontend: 5, backend: 0, fullstack: 3 } },
            { text: "I enjoy it, but it's not my main passion", scores: { frontend: 3, backend: 1, fullstack: 4 } },
            { text: "I'm neutral - I can do it if needed", scores: { frontend: 1, backend: 2, fullstack: 5 } },
            { text: "I prefer to focus on other aspects of development", scores: { frontend: 0, backend: 4, fullstack: 2 } },
            { text: "I find it tedious and would rather work on logic/architecture", scores: { frontend: 0, backend: 5, fullstack: 1 } }
        ]
    },
    {
        id: 2,
        category: "Problem Solving",
        question: "What type of problems do you find most engaging?",
        options: [
            { text: "Making things responsive, accessible, and user-friendly", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Optimizing algorithms and database queries", scores: { frontend: 0, backend: 5, fullstack: 2 } },
            { text: "Building scalable system architectures", scores: { frontend: 0, backend: 5, fullstack: 3 } },
            { text: "Creating smooth animations and interactions", scores: { frontend: 5, backend: 0, fullstack: 1 } },
            { text: "All of the above - I like variety", scores: { frontend: 2, backend: 2, fullstack: 5 } }
        ]
    },
    {
        id: 3,
        category: "Technical Interest",
        question: "Which of these excites you the most?",
        options: [
            { text: "Learning the latest JavaScript frameworks (React, Vue, Angular)", scores: { frontend: 5, backend: 0, fullstack: 3 } },
            { text: "Working with databases and data modeling", scores: { frontend: 0, backend: 5, fullstack: 3 } },
            { text: "API design and microservices architecture", scores: { frontend: 0, backend: 5, fullstack: 3 } },
            { text: "CSS animations and modern layout techniques", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Understanding the full flow from UI to database", scores: { frontend: 1, backend: 1, fullstack: 5 } }
        ]
    },
    {
        id: 4,
        category: "Debugging Preference",
        question: "When debugging, what sounds more interesting to you?",
        options: [
            { text: "Finding why a button isn't aligned correctly across browsers", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Tracing through server logs to find a performance bottleneck", scores: { frontend: 0, backend: 5, fullstack: 2 } },
            { text: "Investigating why data isn't displaying correctly from an API", scores: { frontend: 3, backend: 3, fullstack: 5 } },
            { text: "Optimizing a slow database query", scores: { frontend: 0, backend: 5, fullstack: 3 } },
            { text: "Fixing JavaScript logic that's causing UI glitches", scores: { frontend: 5, backend: 0, fullstack: 3 } }
        ]
    },
    {
        id: 5,
        category: "Work Style",
        question: "How do you prefer to see the results of your work?",
        options: [
            { text: "Immediately visible - I want to see changes in real-time", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Through metrics and logs - numbers tell the story", scores: { frontend: 0, backend: 5, fullstack: 2 } },
            { text: "Through API testing tools like Postman", scores: { frontend: 0, backend: 5, fullstack: 3 } },
            { text: "A mix of visual feedback and data analysis", scores: { frontend: 2, backend: 2, fullstack: 5 } },
            { text: "Through user interactions and feedback", scores: { frontend: 5, backend: 1, fullstack: 3 } }
        ]
    },
    {
        id: 6,
        category: "Learning Style",
        question: "When learning a new technology, what approach appeals to you?",
        options: [
            { text: "Building something visual I can interact with", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Understanding the underlying architecture and theory", scores: { frontend: 0, backend: 5, fullstack: 2 } },
            { text: "Reading documentation and API references", scores: { frontend: 1, backend: 4, fullstack: 3 } },
            { text: "Following tutorials that show immediate visual results", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Building a complete project from front to back", scores: { frontend: 2, backend: 2, fullstack: 5 } }
        ]
    },
    {
        id: 7,
        category: "Technical Challenge",
        question: "Which challenge sounds most appealing?",
        options: [
            { text: "Making a website look perfect on every device and browser", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Designing a database schema for a complex application", scores: { frontend: 0, backend: 5, fullstack: 3 } },
            { text: "Implementing authentication and security features", scores: { frontend: 1, backend: 5, fullstack: 4 } },
            { text: "Creating complex interactive components with state management", scores: { frontend: 5, backend: 0, fullstack: 3 } },
            { text: "Building a complete feature from database to UI", scores: { frontend: 2, backend: 2, fullstack: 5 } }
        ]
    },
    {
        id: 8,
        category: "User Focus",
        question: "How important is direct user interaction to you?",
        options: [
            { text: "Very important - I want to create what users see and touch", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Somewhat important - I like knowing users benefit from my work", scores: { frontend: 3, backend: 2, fullstack: 4 } },
            { text: "Not very important - I prefer working behind the scenes", scores: { frontend: 0, backend: 5, fullstack: 1 } },
            { text: "I want to control the whole user experience", scores: { frontend: 2, backend: 2, fullstack: 5 } },
            { text: "I care more about performance than direct interaction", scores: { frontend: 0, backend: 5, fullstack: 2 } }
        ]
    },
    {
        id: 9,
        category: "Technology Stack",
        question: "Which technology stack interests you most?",
        options: [
            { text: "HTML, CSS, JavaScript, React/Vue, Tailwind", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Node.js, Python/Django, databases, Redis, Docker", scores: { frontend: 0, backend: 5, fullstack: 2 } },
            { text: "REST/GraphQL APIs, authentication, cloud services", scores: { frontend: 0, backend: 5, fullstack: 3 } },
            { text: "All of the above - I want to know everything", scores: { frontend: 2, backend: 2, fullstack: 5 } },
            { text: "Frontend frameworks + API integration", scores: { frontend: 4, backend: 1, fullstack: 4 } }
        ]
    },
    {
        id: 10,
        category: "Career Vision",
        question: "What role do you envision yourself in 5 years?",
        options: [
            { text: "UI/UX Engineer or Frontend Architect", scores: { frontend: 5, backend: 0, fullstack: 1 } },
            { text: "Backend Engineer or Systems Architect", scores: { frontend: 0, backend: 5, fullstack: 1 } },
            { text: "Full-Stack Developer or Technical Lead", scores: { frontend: 1, backend: 1, fullstack: 5 } },
            { text: "DevOps or Infrastructure Engineer", scores: { frontend: 0, backend: 5, fullstack: 2 } },
            { text: "Product Engineer who can work across the entire stack", scores: { frontend: 2, backend: 2, fullstack: 5 } }
        ]
    },
    {
        id: 11,
        category: "Performance Focus",
        question: "What type of performance optimization interests you?",
        options: [
            { text: "Page load times, bundle size, and rendering performance", scores: { frontend: 5, backend: 0, fullstack: 3 } },
            { text: "Database query optimization and indexing", scores: { frontend: 0, backend: 5, fullstack: 3 } },
            { text: "API response times and caching strategies", scores: { frontend: 1, backend: 5, fullstack: 4 } },
            { text: "Animation performance and smooth 60fps interactions", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "End-to-end performance from server to client", scores: { frontend: 2, backend: 2, fullstack: 5 } }
        ]
    },
    {
        id: 12,
        category: "Collaboration",
        question: "Who would you prefer to collaborate closely with?",
        options: [
            { text: "Designers and UX researchers", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Database administrators and DevOps engineers", scores: { frontend: 0, backend: 5, fullstack: 2 } },
            { text: "Product managers and stakeholders", scores: { frontend: 2, backend: 2, fullstack: 5 } },
            { text: "Other frontend developers to build component libraries", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Both frontend and backend teams", scores: { frontend: 2, backend: 2, fullstack: 5 } }
        ]
    },
    {
        id: 13,
        category: "Code Preference",
        question: "What type of code do you find most satisfying to write?",
        options: [
            { text: "Reusable UI components with clean, semantic HTML", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Efficient algorithms and data structures", scores: { frontend: 0, backend: 5, fullstack: 2 } },
            { text: "RESTful API endpoints with proper validation", scores: { frontend: 0, backend: 5, fullstack: 3 } },
            { text: "Complex state management and data flow", scores: { frontend: 4, backend: 1, fullstack: 4 } },
            { text: "Complete features with both client and server code", scores: { frontend: 2, backend: 2, fullstack: 5 } }
        ]
    },
    {
        id: 14,
        category: "Testing Focus",
        question: "What type of testing do you find most valuable?",
        options: [
            { text: "Visual regression testing and browser compatibility", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Unit testing business logic and edge cases", scores: { frontend: 1, backend: 5, fullstack: 3 } },
            { text: "Integration testing for APIs", scores: { frontend: 0, backend: 5, fullstack: 3 } },
            { text: "End-to-end testing of user workflows", scores: { frontend: 3, backend: 1, fullstack: 5 } },
            { text: "Component testing with user interactions", scores: { frontend: 5, backend: 0, fullstack: 3 } }
        ]
    },
    {
        id: 15,
        category: "Project Ownership",
        question: "What level of ownership do you want over a feature?",
        options: [
            { text: "Just the UI - I want it pixel-perfect", scores: { frontend: 5, backend: 0, fullstack: 1 } },
            { text: "Just the backend - data flow and business logic", scores: { frontend: 0, backend: 5, fullstack: 1 } },
            { text: "Complete ownership from database to UI", scores: { frontend: 2, backend: 2, fullstack: 5 } },
            { text: "The API layer - connecting frontend and backend", scores: { frontend: 2, backend: 3, fullstack: 5 } },
            { text: "The user-facing parts - UI and API integration", scores: { frontend: 5, backend: 1, fullstack: 3 } }
        ]
    },
    {
        id: 16,
        category: "Tools & Environment",
        question: "Which development environment sounds most comfortable?",
        options: [
            { text: "Browser DevTools, Figma, Storybook", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Terminal, database clients, API testing tools", scores: { frontend: 0, backend: 5, fullstack: 2 } },
            { text: "Docker, cloud consoles, monitoring dashboards", scores: { frontend: 0, backend: 5, fullstack: 3 } },
            { text: "A mix of browser tools and server tools", scores: { frontend: 2, backend: 2, fullstack: 5 } },
            { text: "Code editor with hot reload and instant feedback", scores: { frontend: 5, backend: 0, fullstack: 2 } }
        ]
    },
    {
        id: 17,
        category: "Complexity Preference",
        question: "What kind of complexity do you enjoy tackling?",
        options: [
            { text: "Complex CSS layouts and responsive design challenges", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Distributed systems and scalability challenges", scores: { frontend: 0, backend: 5, fullstack: 2 } },
            { text: "Data modeling and complex business logic", scores: { frontend: 0, backend: 5, fullstack: 3 } },
            { text: "State management in large frontend applications", scores: { frontend: 5, backend: 0, fullstack: 3 } },
            { text: "Connecting all the pieces of a complex system", scores: { frontend: 2, backend: 2, fullstack: 5 } }
        ]
    },
    {
        id: 18,
        category: "Impact Measurement",
        question: "How do you want to measure your impact?",
        options: [
            { text: "User engagement, conversion rates, UX metrics", scores: { frontend: 5, backend: 1, fullstack: 3 } },
            { text: "System uptime, response times, throughput", scores: { frontend: 0, backend: 5, fullstack: 2 } },
            { text: "Code quality, test coverage, maintainability", scores: { frontend: 2, backend: 3, fullstack: 4 } },
            { text: "Features shipped end-to-end", scores: { frontend: 2, backend: 2, fullstack: 5 } },
            { text: "Accessibility scores and cross-browser compatibility", scores: { frontend: 5, backend: 0, fullstack: 2 } }
        ]
    },
    {
        id: 19,
        category: "Learning Breadth vs Depth",
        question: "What's your preferred learning approach?",
        options: [
            { text: "Deep expertise in frontend technologies and best practices", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Deep expertise in backend systems and architecture", scores: { frontend: 0, backend: 5, fullstack: 2 } },
            { text: "Broad knowledge across the entire web stack", scores: { frontend: 2, backend: 2, fullstack: 5 } },
            { text: "Specializing in one framework/technology", scores: { frontend: 3, backend: 3, fullstack: 1 } },
            { text: "Jack of all trades, master of none", scores: { frontend: 1, backend: 1, fullstack: 5 } }
        ]
    },
    {
        id: 20,
        category: "Day-to-Day Work",
        question: "What does your ideal workday look like?",
        options: [
            { text: "Building UI components, styling, and polishing interactions", scores: { frontend: 5, backend: 0, fullstack: 2 } },
            { text: "Writing API endpoints, database queries, and business logic", scores: { frontend: 0, backend: 5, fullstack: 2 } },
            { text: "Switching between frontend and backend tasks", scores: { frontend: 2, backend: 2, fullstack: 5 } },
            { text: "Working on infrastructure, deployment, and DevOps", scores: { frontend: 0, backend: 5, fullstack: 3 } },
            { text: "Taking a feature from design to production", scores: { frontend: 2, backend: 2, fullstack: 5 } }
        ]
    }
];

// Application state
let currentQuestionIndex = 0;
let answers = [];
let scores = { frontend: 0, backend: 0, fullstack: 0 };

// DOM elements
const welcomeScreen = document.getElementById('welcomeScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const startBtn = document.getElementById('startBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const retakeBtn = document.getElementById('retakeBtn');
const questionContainer = document.getElementById('questionContainer');
const progressFill = document.getElementById('progressFill');
const currentQuestionSpan = document.getElementById('currentQuestion');
const totalQuestionsSpan = document.getElementById('totalQuestions');

// Initialize
function init() {
    totalQuestionsSpan.textContent = questions.length;
    renderAllQuestions();

    startBtn.addEventListener('click', startQuiz);
    prevBtn.addEventListener('click', previousQuestion);
    nextBtn.addEventListener('click', nextQuestion);
    retakeBtn.addEventListener('click', resetQuiz);
}

// Render all questions (hidden initially)
function renderAllQuestions() {
    questionContainer.innerHTML = '';

    questions.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question';
        questionDiv.dataset.questionId = q.id;

        if (index === 0) {
            questionDiv.classList.add('active');
        }

        questionDiv.innerHTML = `
            <span class="question-category">${q.category}</span>
            <h3>${q.question}</h3>
            <div class="options">
                ${q.options.map((option, optIndex) => `
                    <label class="option" data-option-index="${optIndex}">
                        <input type="radio" name="question-${q.id}" value="${optIndex}">
                        ${option.text}
                    </label>
                `).join('')}
            </div>
        `;

        questionContainer.appendChild(questionDiv);

        // Add event listeners to options
        const optionLabels = questionDiv.querySelectorAll('.option');
        optionLabels.forEach(label => {
            label.addEventListener('click', () => handleOptionClick(q.id, label));
        });
    });
}

// Handle option selection
function handleOptionClick(questionId, label) {
    const questionDiv = document.querySelector(`[data-question-id="${questionId}"]`);
    const allOptions = questionDiv.querySelectorAll('.option');
    const radio = label.querySelector('input[type="radio"]');

    // Remove selected class from all options
    allOptions.forEach(opt => opt.classList.remove('selected'));

    // Add selected class to clicked option
    label.classList.add('selected');
    radio.checked = true;

    // Save answer
    const optionIndex = parseInt(label.dataset.optionIndex);
    const question = questions.find(q => q.id === questionId);

    answers[currentQuestionIndex] = {
        questionId: questionId,
        optionIndex: optionIndex,
        scores: question.options[optionIndex].scores
    };

    // Enable next button
    nextBtn.disabled = false;
}

// Start quiz
function startQuiz() {
    welcomeScreen.classList.remove('active');
    quizScreen.classList.add('active');
    updateProgress();
}

// Previous question
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        const currentQuestion = document.querySelector('.question.active');
        currentQuestion.classList.remove('active');

        currentQuestionIndex--;

        const prevQuestion = document.querySelector(`[data-question-id="${questions[currentQuestionIndex].id}"]`);
        prevQuestion.classList.add('active');

        updateProgress();
        updateNavigationButtons();
    }
}

// Next question
function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        const currentQuestion = document.querySelector('.question.active');
        currentQuestion.classList.remove('active');

        currentQuestionIndex++;

        const nextQuestion = document.querySelector(`[data-question-id="${questions[currentQuestionIndex].id}"]`);
        nextQuestion.classList.add('active');

        updateProgress();
        updateNavigationButtons();

        // Check if this question has already been answered
        if (answers[currentQuestionIndex]) {
            nextBtn.disabled = false;
        } else {
            nextBtn.disabled = true;
        }
    } else {
        // Last question - show results
        calculateScores();
        showResults();
    }
}

// Update progress bar
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFill.style.width = `${progress}%`;
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
}

// Update navigation buttons
function updateNavigationButtons() {
    prevBtn.disabled = currentQuestionIndex === 0;

    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.textContent = 'See Results';
    } else {
        nextBtn.textContent = 'Next';
    }
}

// Calculate final scores
function calculateScores() {
    scores = { frontend: 0, backend: 0, fullstack: 0 };

    answers.forEach(answer => {
        if (answer) {
            scores.frontend += answer.scores.frontend;
            scores.backend += answer.scores.backend;
            scores.fullstack += answer.scores.fullstack;
        }
    });
}

// Show results
function showResults() {
    quizScreen.classList.remove('active');
    resultsScreen.classList.add('active');

    const totalPoints = scores.frontend + scores.backend + scores.fullstack;
    const frontendPercentage = Math.round((scores.frontend / totalPoints) * 100);
    const backendPercentage = Math.round((scores.backend / totalPoints) * 100);
    const fullstackPercentage = Math.round((scores.fullstack / totalPoints) * 100);

    // Determine primary recommendation
    const maxScore = Math.max(scores.frontend, scores.backend, scores.fullstack);
    let recommendation = '';
    let recommendationTitle = '';
    let learningPath = [];

    if (scores.fullstack === maxScore) {
        recommendationTitle = 'Full-Stack Developer';
        recommendation = `
            <p>You're a natural <strong>Full-Stack Developer</strong>! You thrive on understanding the complete picture and enjoy working across the entire technology stack. You don't want to be limited to just frontend or backend - you want to build complete features from start to finish.</p>
            <p><strong>Why this suits you:</strong></p>
            <ul>
                <li>You enjoy variety and switching between different types of challenges</li>
                <li>You want complete ownership over features</li>
                <li>You're curious about how all the pieces connect together</li>
                <li>You like being versatile and adaptable to team needs</li>
            </ul>
        `;
        learningPath = [
            'Start with <strong>HTML, CSS, and JavaScript fundamentals</strong>',
            'Learn a <strong>frontend framework</strong> (React, Vue, or Angular)',
            'Pick a <strong>backend language</strong> (Node.js, Python, or Java)',
            'Understand <strong>databases</strong> (SQL and NoSQL)',
            'Learn about <strong>REST APIs and authentication</strong>',
            'Study <strong>deployment and DevOps basics</strong>',
            'Build complete projects that showcase both frontend and backend skills'
        ];
    } else if (scores.frontend === maxScore) {
        recommendationTitle = 'Front-End Developer';
        recommendation = `
            <p>You're meant to be a <strong>Front-End Developer</strong>! You have a passion for creating beautiful, intuitive user interfaces and bringing designs to life. You care about user experience, visual details, and making the web accessible and delightful.</p>
            <p><strong>Why this suits you:</strong></p>
            <ul>
                <li>You love seeing immediate visual results of your work</li>
                <li>You're interested in design, UX, and user interactions</li>
                <li>You enjoy working with designers and user feedback</li>
                <li>You want to specialize deeply in modern frontend technologies</li>
            </ul>
        `;
        learningPath = [
            'Master <strong>HTML5 and semantic markup</strong>',
            'Become proficient in <strong>CSS, Flexbox, and Grid</strong>',
            'Learn <strong>JavaScript ES6+ thoroughly</strong>',
            'Pick a major <strong>frontend framework</strong> (React is most popular)',
            'Study <strong>responsive design and mobile-first development</strong>',
            'Learn <strong>accessibility (a11y) best practices</strong>',
            'Explore <strong>CSS frameworks</strong> (Tailwind, Material-UI)',
            'Build a portfolio of beautiful, interactive projects'
        ];
    } else {
        recommendationTitle = 'Back-End Developer';
        recommendation = `
            <p>You're a perfect fit for <strong>Back-End Development</strong>! You're drawn to the logic, architecture, and infrastructure that powers applications. You care about efficiency, scalability, and building robust systems that work reliably at scale.</p>
            <p><strong>Why this suits you:</strong></p>
            <ul>
                <li>You enjoy working with data, algorithms, and system design</li>
                <li>You prefer solving logical problems over visual challenges</li>
                <li>You're interested in performance, security, and scalability</li>
                <li>You like working behind the scenes to make things work smoothly</li>
            </ul>
        `;
        learningPath = [
            'Choose a <strong>backend language</strong> (Python, Node.js, Java, or Go)',
            'Learn <strong>SQL and database design</strong> (PostgreSQL, MySQL)',
            'Understand <strong>RESTful API design principles</strong>',
            'Study <strong>authentication and authorization</strong>',
            'Learn about <strong>NoSQL databases</strong> (MongoDB, Redis)',
            'Explore <strong>caching strategies and optimization</strong>',
            'Study <strong>Docker and containerization</strong>',
            'Build APIs and backend systems for real projects'
        ];
    }

    const resultsHTML = `
        <div class="result-card">
            <h3>${recommendationTitle}</h3>
            <div class="percentage">${Math.max(frontendPercentage, backendPercentage, fullstackPercentage)}%</div>
            <p>Based on your preferences and interests</p>
        </div>

        <div class="score-breakdown">
            <h4>Your Complete Profile</h4>

            <div class="score-item">
                <div class="score-label">
                    <span>Front-End Development</span>
                    <span>${frontendPercentage}%</span>
                </div>
                <div class="score-bar">
                    <div class="score-bar-fill frontend" style="width: ${frontendPercentage}%">
                        ${frontendPercentage > 15 ? frontendPercentage + '%' : ''}
                    </div>
                </div>
            </div>

            <div class="score-item">
                <div class="score-label">
                    <span>Back-End Development</span>
                    <span>${backendPercentage}%</span>
                </div>
                <div class="score-bar">
                    <div class="score-bar-fill backend" style="width: ${backendPercentage}%">
                        ${backendPercentage > 15 ? backendPercentage + '%' : ''}
                    </div>
                </div>
            </div>

            <div class="score-item">
                <div class="score-label">
                    <span>Full-Stack Development</span>
                    <span>${fullstackPercentage}%</span>
                </div>
                <div class="score-bar">
                    <div class="score-bar-fill fullstack" style="width: ${fullstackPercentage}%">
                        ${fullstackPercentage > 15 ? fullstackPercentage + '%' : ''}
                    </div>
                </div>
            </div>
        </div>

        <div class="recommendation">
            <h4>Your Personalized Recommendation</h4>
            ${recommendation}
        </div>

        <div class="learning-path">
            <h4>Your Learning Path</h4>
            <ol>
                ${learningPath.map(step => `<li>${step}</li>`).join('')}
            </ol>
        </div>
    `;

    document.getElementById('resultsContainer').innerHTML = resultsHTML;
}

// Reset quiz
function resetQuiz() {
    currentQuestionIndex = 0;
    answers = [];
    scores = { frontend: 0, backend: 0, fullstack: 0 };

    resultsScreen.classList.remove('active');
    welcomeScreen.classList.add('active');

    // Reset all radio buttons and selections
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.checked = false;
    });
    document.querySelectorAll('.option.selected').forEach(option => {
        option.classList.remove('selected');
    });

    // Reset to first question
    document.querySelectorAll('.question').forEach((q, index) => {
        q.classList.remove('active');
        if (index === 0) {
            q.classList.add('active');
        }
    });

    nextBtn.disabled = true;
    prevBtn.disabled = true;
    nextBtn.textContent = 'Next';

    updateProgress();
}

// Initialize the app
init();
