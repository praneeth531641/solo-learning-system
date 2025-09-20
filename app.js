// Advanced Solo Learning System JavaScript

class SoloLearningSystem {
    constructor() {
        this.currentDay = 1;
        this.currentTopic = null;
        this.timerInterval = null;
        this.timerState = {
            minutes: 25,
            seconds: 0,
            isRunning: false,
            isPaused: false
        };
        this.userData = {
            progress: {},
            quizScores: {},
            studyTime: {},
            notes: {},
            bookmarks: [],
            streakData: {
                current: 0,
                longest: 0,
                lastStudyDate: null
            },
            completedTopics: {},
            settings: {
                theme: 'dark',
                studyHoursPerDay: 6,
                reminderTimes: ['09:00', '14:00', '19:00']
            }
        };
        this.curriculumData = {
            "dsa": {
                "name": "Algorithm Mastery Path",
                "days": 95,
                "modules": [
                    {
                        "name": "Mathematical Foundations",
                        "days": 21,
                        "dailyPlans": [
                            {
                                "day": 1,
                                "title": "Big O Notation Fundamentals",
                                "totalHours": 6,
                                "topics": [
                                    {
                                        "id": "topic-1",
                                        "name": "Time Complexity Analysis",
                                        "duration": 90,
                                        "difficulty": "Beginner",
                                        "objectives": ["Understand O(1), O(n), O(log n)", "Analyze simple algorithms", "Compare algorithm efficiency"],
                                        "resources": [
                                            {"type": "video", "title": "Big O Explained", "url": "https://youtube.com/watch?v=v4cd1O4zkGw", "duration": 30},
                                            {"type": "article", "title": "Big O Cheat Sheet", "url": "https://bigocheatsheet.com", "difficulty": "reference"},
                                            {"type": "practice", "title": "Time Complexity Quiz", "url": "https://leetcode.com", "problems": 5}
                                        ],
                                        "quiz": [
                                            {
                                                "question": "What is the time complexity of binary search?",
                                                "options": ["O(1)", "O(log n)", "O(n)", "O(n²)"],
                                                "correct": 1,
                                                "explanation": "Binary search eliminates half the search space in each iteration, resulting in O(log n) time complexity."
                                            },
                                            {
                                                "question": "Which operation has O(1) time complexity?",
                                                "options": ["Array search", "Hash table lookup", "Sorting", "Tree traversal"],
                                                "correct": 1,
                                                "explanation": "Hash table lookup has average O(1) time complexity due to direct key-to-index mapping."
                                            }
                                        ]
                                    },
                                    {
                                        "id": "topic-2",
                                        "name": "Space Complexity",
                                        "duration": 90,
                                        "difficulty": "Beginner",
                                        "objectives": ["Understand memory usage", "Analyze recursive algorithms", "Optimize space usage"],
                                        "resources": [
                                            {"type": "video", "title": "Space Complexity Explained", "url": "https://youtube.com", "duration": 25},
                                            {"type": "documentation", "title": "Memory Management", "url": "https://docs.example.com"}
                                        ],
                                        "quiz": [
                                            {
                                                "question": "What is the space complexity of merge sort?",
                                                "options": ["O(1)", "O(log n)", "O(n)", "O(n²)"],
                                                "correct": 2,
                                                "explanation": "Merge sort requires O(n) extra space for the temporary arrays used during merging."
                                            }
                                        ]
                                    },
                                    {
                                        "id": "topic-3",
                                        "name": "Algorithm Analysis Techniques",
                                        "duration": 120,
                                        "difficulty": "Intermediate",
                                        "objectives": ["Master worst/best/average case analysis", "Learn amortized analysis", "Understand practical complexity"],
                                        "resources": [
                                            {"type": "article", "title": "Analysis Techniques Guide", "url": "https://example.com", "duration": 45},
                                            {"type": "practice", "title": "Analysis Problems", "url": "https://practice.com", "problems": 10}
                                        ],
                                        "quiz": [
                                            {
                                                "question": "What does amortized analysis help with?",
                                                "options": ["Memory optimization", "Average performance over sequences", "Worst-case scenarios", "Code readability"],
                                                "correct": 1,
                                                "explanation": "Amortized analysis averages the time complexity over a sequence of operations."
                                            }
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        
        this.charts = {};
    }

    init() {
        // Load user data first
        this.loadUserData();
        
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupApplication();
            });
        } else {
            this.setupApplication();
        }
    }

    setupApplication() {
        this.setupEventListeners();
        this.initializeViews();
        this.loadDashboard();
        this.setupTimer();
        setTimeout(() => {
            this.initializeCharts();
        }, 100);
        this.updateStreakDisplay();
        this.applyTheme();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const view = e.target.dataset.view;
                this.switchView(view);
            });
        });

        // Theme toggle
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }

        // Start day button
        const startDayBtn = document.querySelector('.start-day-btn');
        if (startDayBtn) {
            startDayBtn.addEventListener('click', () => {
                this.switchView('curriculum');
            });
        }

        // Timer controls
        const startTimer = document.getElementById('start-timer');
        const pauseTimer = document.getElementById('pause-timer');
        const resetTimer = document.getElementById('reset-timer');
        
        if (startTimer) startTimer.addEventListener('click', () => this.startTimer());
        if (pauseTimer) pauseTimer.addEventListener('click', () => this.pauseTimer());
        if (resetTimer) resetTimer.addEventListener('click', () => this.resetTimer());

        // Modal controls
        const closeQuiz = document.getElementById('close-quiz');
        const closeNote = document.getElementById('close-note');
        
        if (closeQuiz) closeQuiz.addEventListener('click', () => this.closeModal('quiz-modal'));
        if (closeNote) closeNote.addEventListener('click', () => this.closeModal('note-modal'));
        
        // Note modal
        const saveNote = document.getElementById('save-note');
        const cancelNote = document.getElementById('cancel-note');
        
        if (saveNote) saveNote.addEventListener('click', () => this.saveNote());
        if (cancelNote) cancelNote.addEventListener('click', () => this.closeModal('note-modal'));

        // Calendar navigation
        const prevMonth = document.getElementById('prev-month');
        const nextMonth = document.getElementById('next-month');
        
        if (prevMonth) prevMonth.addEventListener('click', () => this.navigateCalendar(-1));
        if (nextMonth) nextMonth.addEventListener('click', () => this.navigateCalendar(1));

        // Resource filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterResources(e.target.dataset.filter);
            });
        });

        // Modal backdrop clicks
        document.querySelectorAll('.modal__backdrop').forEach(backdrop => {
            backdrop.addEventListener('click', (e) => {
                if (e.target === backdrop) {
                    this.closeModal(e.target.closest('.modal').id);
                }
            });
        });
    }

    switchView(viewName) {
        console.log('Switching to view:', viewName);
        
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.querySelector(`[data-view="${viewName}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        // Update views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });
        const activeView = document.getElementById(viewName);
        if (activeView) {
            activeView.classList.add('active');
        }

        // Load view-specific content
        switch(viewName) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'curriculum':
                this.loadTodaysCurriculum();
                break;
            case 'analytics':
                this.loadAnalytics();
                break;
            case 'calendar':
                this.loadCalendar();
                break;
            case 'resources':
                this.loadResources();
                break;
        }
    }

    initializeViews() {
        // Ensure dashboard is active by default
        document.getElementById('dashboard').classList.add('active');
        document.querySelector('[data-view="dashboard"]').classList.add('active');
    }

    loadDashboard() {
        this.updateProgressRing();
        this.updateStatCards();
        this.loadSchedulePreview();
        setTimeout(() => {
            this.updateProgressChart();
        }, 200);
    }

    updateProgressRing() {
        const totalTopics = this.getCurrentDayTopics().length;
        const completedTopics = Object.keys(this.userData.completedTopics).filter(id => 
            this.userData.completedTopics[id]).length;
        const percentage = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
        
        const circle = document.querySelector('.progress-ring__circle');
        if (circle) {
            const circumference = 2 * Math.PI * 50;
            const offset = circumference - (percentage / 100) * circumference;
            
            circle.style.strokeDashoffset = offset;
        }
        
        const percentageEl = document.querySelector('.progress-percentage');
        if (percentageEl) {
            percentageEl.textContent = `${percentage}%`;
        }
    }

    updateStatCards() {
        const topics = this.getCurrentDayTopics();
        const completedCount = topics.filter(topic => this.userData.completedTopics[topic.id]).length;
        const totalStudyTime = this.getTotalStudyTime();
        const averageQuizScore = this.getAverageQuizScore();

        const statCards = document.querySelectorAll('.stat-card__value');
        if (statCards.length >= 4) {
            statCards[0].textContent = `${completedCount}/${topics.length}`;
            statCards[1].textContent = this.formatTime(totalStudyTime);
            statCards[2].textContent = `${averageQuizScore}%`;
            statCards[3].textContent = `Day ${this.currentDay}`;
        }
    }

    loadSchedulePreview() {
        const topics = this.getCurrentDayTopics();
        const container = document.querySelector('.schedule-preview');
        
        if (container) {
            container.innerHTML = topics.map(topic => `
                <div class="topic-preview ${this.userData.completedTopics[topic.id] ? 'completed' : ''}">
                    <div class="topic-preview__info">
                        <h4>${topic.name}</h4>
                        <p>${topic.objectives.slice(0, 2).join(', ')}</p>
                    </div>
                    <span class="topic-preview__duration">${topic.duration}min</span>
                </div>
            `).join('');
        }
    }

    loadTodaysCurriculum() {
        const topics = this.getCurrentDayTopics();
        this.renderTopicsList(topics);
        this.showTopicDetailPlaceholder();
    }

    renderTopicsList(topics) {
        const container = document.getElementById('topics-list');
        
        if (container) {
            container.innerHTML = topics.map(topic => `
                <div class="topic-item ${this.userData.completedTopics[topic.id] ? 'completed' : ''}" 
                     data-topic-id="${topic.id}">
                    <div class="topic-header">
                        <h3 class="topic-title">${topic.name}</h3>
                        <span class="topic-duration">${topic.duration}min</span>
                    </div>
                    <div class="topic-objectives">
                        <h4>Learning Objectives:</h4>
                        <ul class="objectives-list">
                            ${topic.objectives.map(obj => `<li>${obj}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="topic-actions">
                        <button class="btn btn--sm btn--primary" onclick="window.learningSystem.selectTopic('${topic.id}')">
                            ${this.userData.completedTopics[topic.id] ? 'Review' : 'Start Learning'}
                        </button>
                        <button class="btn btn--sm btn--secondary" onclick="window.learningSystem.openNoteModal('${topic.id}')">
                            📝 Notes
                        </button>
                        <button class="btn btn--sm btn--outline" onclick="window.learningSystem.startQuiz('${topic.id}')">
                            🎯 Quiz
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }

    selectTopic(topicId) {
        console.log('Selecting topic:', topicId);
        
        // Remove active class from all topics
        document.querySelectorAll('.topic-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Add active class to selected topic
        const topicElement = document.querySelector(`[data-topic-id="${topicId}"]`);
        if (topicElement) {
            topicElement.classList.add('active');
        }
        
        this.currentTopic = topicId;
        this.showTopicDetail(topicId);
        this.updateCurrentTopicIndicator(topicId);
    }

    showTopicDetail(topicId) {
        const topic = this.getTopicById(topicId);
        const container = document.getElementById('topic-detail');
        
        if (container && topic) {
            container.innerHTML = `
                <div class="topic-detail__header">
                    <h3 class="topic-detail__title">${topic.name}</h3>
                    <div class="difficulty-badge difficulty--${topic.difficulty.toLowerCase()}">${topic.difficulty}</div>
                </div>
                <div class="topic-detail__resources">
                    <h4>Resources</h4>
                    ${topic.resources.map(resource => `
                        <div class="resource-item">
                            <div class="resource-info">
                                <div class="resource-icon resource-icon--${resource.type}">
                                    ${this.getResourceIcon(resource.type)}
                                </div>
                                <div class="resource-content">
                                    <h4>${resource.title}</h4>
                                    <p>${resource.type.charAt(0).toUpperCase() + resource.type.slice(1)} • ${resource.duration || 'N/A'}min</p>
                                </div>
                            </div>
                            <div class="resource-actions">
                                <button class="btn btn--sm btn--outline" onclick="window.learningSystem.openResource('${resource.url}')">
                                    Open
                                </button>
                                <button class="btn btn--sm btn--secondary" onclick="window.learningSystem.bookmarkResource('${topicId}', '${resource.title}', '${resource.url}')">
                                    📌
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="topic-actions" style="margin-top: 24px;">
                    <button class="btn btn--primary" onclick="window.learningSystem.completeTopicStudy('${topicId}')">
                        ${this.userData.completedTopics[topicId] ? '✅ Completed' : 'Mark as Studied'}
                    </button>
                </div>
            `;
        }
    }

    showTopicDetailPlaceholder() {
        const container = document.getElementById('topic-detail');
        if (container) {
            container.innerHTML = `
                <div class="topic-detail__placeholder">
                    <p>Select a topic to view details, resources, and take notes</p>
                </div>
            `;
        }
    }

    getResourceIcon(type) {
        const icons = {
            video: '🎥',
            article: '📄',
            practice: '💻',
            documentation: '📚',
            book: '📖'
        };
        return icons[type] || '📄';
    }

    openResource(url) {
        window.open(url, '_blank');
    }

    bookmarkResource(topicId, title, url) {
        const bookmark = {
            id: Date.now().toString(),
            topicId,
            title,
            url,
            addedAt: new Date().toISOString()
        };
        
        this.userData.bookmarks.push(bookmark);
        this.saveUserData();
        this.showToast('Resource bookmarked successfully!');
    }

    completeTopicStudy(topicId) {
        this.userData.completedTopics[topicId] = true;
        this.userData.studyTime[topicId] = (this.userData.studyTime[topicId] || 0) + 25; // Add study time
        this.saveUserData();
        
        // Update UI
        this.loadDashboard();
        this.loadTodaysCurriculum();
        this.showToast('Topic marked as completed!');
        
        // Update streak
        this.updateStreak();
    }

    startQuiz(topicId) {
        console.log('Starting quiz for topic:', topicId);
        
        const topic = this.getTopicById(topicId);
        if (!topic || !topic.quiz || topic.quiz.length === 0) {
            this.showToast('No quiz available for this topic');
            return;
        }
        
        this.currentQuiz = {
            topicId,
            questions: topic.quiz,
            currentQuestion: 0,
            answers: [],
            score: 0
        };
        
        this.showQuizModal();
    }

    showQuizModal() {
        const modal = document.getElementById('quiz-modal');
        const content = document.getElementById('quiz-content');
        const quiz = this.currentQuiz;
        const question = quiz.questions[quiz.currentQuestion];
        
        if (content) {
            content.innerHTML = `
                <div class="quiz-progress">
                    <p>Question ${quiz.currentQuestion + 1} of ${quiz.questions.length}</p>
                </div>
                <div class="quiz-question">
                    <h4>${question.question}</h4>
                    <div class="quiz-options">
                        ${question.options.map((option, index) => `
                            <div class="quiz-option" data-option="${index}">
                                ${option}
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="quiz-actions" style="margin-top: 24px;">
                    <button class="btn btn--primary" id="submit-answer" disabled>Submit Answer</button>
                    ${quiz.currentQuestion > 0 ? '<button class="btn btn--secondary" id="prev-question">Previous</button>' : ''}
                </div>
            `;
            
            this.setupQuizInteractions();
        }
        
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    setupQuizInteractions() {
        const options = document.querySelectorAll('.quiz-option');
        const submitBtn = document.getElementById('submit-answer');
        let selectedOption = -1;
        
        options.forEach((option, index) => {
            option.addEventListener('click', () => {
                options.forEach(opt => opt.classList.remove('selected'));
                option.classList.add('selected');
                selectedOption = index;
                if (submitBtn) {
                    submitBtn.disabled = false;
                }
            });
        });
        
        if (submitBtn) {
            submitBtn.addEventListener('click', () => {
                this.submitQuizAnswer(selectedOption);
            });
        }
        
        const prevBtn = document.getElementById('prev-question');
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                this.previousQuizQuestion();
            });
        }
    }

    submitQuizAnswer(selectedOption) {
        const quiz = this.currentQuiz;
        const question = quiz.questions[quiz.currentQuestion];
        const isCorrect = selectedOption === question.correct;
        
        quiz.answers[quiz.currentQuestion] = selectedOption;
        if (isCorrect) quiz.score++;
        
        // Show correct answer
        const options = document.querySelectorAll('.quiz-option');
        if (options[question.correct]) {
            options[question.correct].classList.add('correct');
        }
        if (!isCorrect && options[selectedOption]) {
            options[selectedOption].classList.add('incorrect');
        }
        
        // Show explanation
        const content = document.getElementById('quiz-content');
        if (content) {
            const explanation = document.createElement('div');
            explanation.className = 'quiz-explanation';
            explanation.style.marginTop = '16px';
            explanation.style.padding = '16px';
            explanation.style.background = 'var(--color-bg-2)';
            explanation.style.borderRadius = 'var(--radius-base)';
            explanation.innerHTML = `
                <p><strong>${isCorrect ? '✅ Correct!' : '❌ Incorrect'}</strong></p>
                <p>${question.explanation}</p>
            `;
            content.appendChild(explanation);
        }
        
        // Update submit button
        const submitBtn = document.getElementById('submit-answer');
        if (submitBtn) {
            if (quiz.currentQuestion < quiz.questions.length - 1) {
                submitBtn.textContent = 'Next Question';
                submitBtn.onclick = () => this.nextQuizQuestion();
            } else {
                submitBtn.textContent = 'Finish Quiz';
                submitBtn.onclick = () => this.finishQuiz();
            }
        }
    }

    nextQuizQuestion() {
        this.currentQuiz.currentQuestion++;
        this.showQuizModal();
    }

    finishQuiz() {
        const quiz = this.currentQuiz;
        const percentage = Math.round((quiz.score / quiz.questions.length) * 100);
        
        // Save quiz score
        this.userData.quizScores[quiz.topicId] = percentage;
        this.saveUserData();
        
        // Show results
        const content = document.getElementById('quiz-content');
        if (content) {
            content.innerHTML = `
                <div class="quiz-results" style="text-align: center;">
                    <h3>Quiz Complete!</h3>
                    <div style="font-size: 48px; margin: 24px 0;">
                        ${percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '📚'}
                    </div>
                    <p style="font-size: 24px; font-weight: bold; color: var(--color-primary);">
                        ${quiz.score}/${quiz.questions.length} (${percentage}%)
                    </p>
                    <p>${this.getQuizFeedback(percentage)}</p>
                    <button class="btn btn--primary" onclick="window.learningSystem.closeModal('quiz-modal')">
                        Continue Learning
                    </button>
                </div>
            `;
        }
        
        this.showToast(`Quiz completed! Score: ${percentage}%`);
    }

    getQuizFeedback(percentage) {
        if (percentage >= 90) return "Outstanding! You've mastered this topic.";
        if (percentage >= 80) return "Great job! You have a solid understanding.";
        if (percentage >= 70) return "Good work! Review the material for better retention.";
        if (percentage >= 60) return "Not bad! Consider reviewing the resources again.";
        return "Keep studying! Review the materials and try again.";
    }

    // Timer functionality
    setupTimer() {
        this.updateTimerDisplay();
    }

    startTimer() {
        console.log('Starting timer');
        if (!this.timerState.isRunning) {
            this.timerState.isRunning = true;
            this.timerState.isPaused = false;
            
            this.timerInterval = setInterval(() => {
                if (this.timerState.seconds === 0) {
                    if (this.timerState.minutes === 0) {
                        this.completeTimerSession();
                        return;
                    }
                    this.timerState.minutes--;
                    this.timerState.seconds = 59;
                } else {
                    this.timerState.seconds--;
                }
                this.updateTimerDisplay();
            }, 1000);
        }
    }

    pauseTimer() {
        console.log('Pausing timer');
        if (this.timerState.isRunning) {
            this.timerState.isRunning = false;
            this.timerState.isPaused = true;
            clearInterval(this.timerInterval);
        }
    }

    resetTimer() {
        console.log('Resetting timer');
        this.timerState.isRunning = false;
        this.timerState.isPaused = false;
        this.timerState.minutes = 25;
        this.timerState.seconds = 0;
        clearInterval(this.timerInterval);
        this.updateTimerDisplay();
    }

    updateTimerDisplay() {
        const minutes = this.timerState.minutes.toString().padStart(2, '0');
        const seconds = this.timerState.seconds.toString().padStart(2, '0');
        const timerDisplay = document.querySelector('.timer-time');
        if (timerDisplay) {
            timerDisplay.textContent = `${minutes}:${seconds}`;
        }
    }

    completeTimerSession() {
        this.resetTimer();
        this.showToast('🎉 Focus session completed! Great work!');
        
        // Add study time if topic is selected
        if (this.currentTopic) {
            this.userData.studyTime[this.currentTopic] = (this.userData.studyTime[this.currentTopic] || 0) + 25;
            this.saveUserData();
        }
    }

    updateCurrentTopicIndicator(topicId) {
        const topic = this.getTopicById(topicId);
        const indicator = document.querySelector('.current-topic-indicator span');
        if (indicator && topic) {
            indicator.innerHTML = `Currently studying: <strong>${topic.name}</strong>`;
        }
    }

    // Note-taking functionality
    openNoteModal(topicId) {
        console.log('Opening note modal for topic:', topicId);
        
        this.currentNoteTopicId = topicId;
        const topic = this.getTopicById(topicId);
        const existingNote = this.userData.notes[topicId];
        
        const titleInput = document.getElementById('note-title');
        const contentInput = document.getElementById('note-content');
        
        if (titleInput && topic) {
            titleInput.value = existingNote ? existingNote.title : `Notes: ${topic.name}`;
        }
        if (contentInput) {
            contentInput.value = existingNote ? existingNote.content : '';
        }
        
        const modal = document.getElementById('note-modal');
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    saveNote() {
        const titleInput = document.getElementById('note-title');
        const contentInput = document.getElementById('note-content');
        
        const title = titleInput ? titleInput.value : '';
        const content = contentInput ? contentInput.value : '';
        
        if (!title.trim() || !content.trim()) {
            this.showToast('Please enter both title and content for the note');
            return;
        }
        
        this.userData.notes[this.currentNoteTopicId] = {
            title: title.trim(),
            content: content.trim(),
            lastModified: new Date().toISOString()
        };
        
        this.saveUserData();
        this.closeModal('note-modal');
        this.showToast('Note saved successfully!');
    }

    // Analytics
    loadAnalytics() {
        setTimeout(() => {
            this.updateTimeChart();
            this.updateQuizChart();
            this.updateWeeklyChart();
        }, 200);
    }

    initializeCharts() {
        // Initialize empty charts
        this.createProgressChart();
        this.createTimeChart();
        this.createQuizChart();
        this.createWeeklyChart();
    }

    createProgressChart() {
        const canvas = document.getElementById('progressChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const topics = this.getCurrentDayTopics();
        const completed = topics.filter(topic => this.userData.completedTopics[topic.id]).length;
        
        this.charts.progress = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Completed', 'Remaining'],
                datasets: [{
                    data: [completed, topics.length - completed],
                    backgroundColor: ['#1FB8CD', '#ECEBD5'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    updateProgressChart() {
        if (this.charts.progress) {
            const topics = this.getCurrentDayTopics();
            const completed = topics.filter(topic => this.userData.completedTopics[topic.id]).length;
            
            this.charts.progress.data.datasets[0].data = [completed, topics.length - completed];
            this.charts.progress.update();
        }
    }

    createTimeChart() {
        const canvas = document.getElementById('timeChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        this.charts.time = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Study Hours',
                    data: [2, 3, 1, 4, 2, 0, 1],
                    backgroundColor: '#1FB8CD',
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 6
                    }
                }
            }
        });
    }

    updateTimeChart() {
        // Update with actual data
        if (this.charts.time) {
            this.charts.time.update();
        }
    }

    createQuizChart() {
        const canvas = document.getElementById('quizChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        this.charts.quiz = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
                datasets: [{
                    label: 'Quiz Scores (%)',
                    data: [0, 0, 0, 0, 0],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }

    updateQuizChart() {
        if (this.charts.quiz) {
            const scores = Object.values(this.userData.quizScores);
            if (scores.length > 0) {
                this.charts.quiz.data.datasets[0].data = scores.slice(-5);
                this.charts.quiz.update();
            }
        }
    }

    createWeeklyChart() {
        const canvas = document.getElementById('weeklyChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        this.charts.weekly = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Topics Completed',
                    data: [0, 0, 0, 0],
                    borderColor: '#FFC185',
                    backgroundColor: 'rgba(255, 193, 133, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    updateWeeklyChart() {
        if (this.charts.weekly) {
            this.charts.weekly.update();
        }
    }

    // Calendar functionality
    loadCalendar() {
        const now = new Date();
        this.renderCalendar(now.getFullYear(), now.getMonth());
    }

    renderCalendar(year, month) {
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                           'July', 'August', 'September', 'October', 'November', 'December'];
        
        const monthDisplay = document.querySelector('.calendar-month');
        if (monthDisplay) {
            monthDisplay.textContent = `${monthNames[month]} ${year}`;
        }
        
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();
        
        const grid = document.getElementById('calendar-grid');
        if (grid) {
            grid.innerHTML = '';
            
            // Add day headers
            const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            dayHeaders.forEach(day => {
                const header = document.createElement('div');
                header.className = 'calendar-day-header';
                header.textContent = day;
                header.style.fontWeight = 'bold';
                header.style.textAlign = 'center';
                header.style.padding = '8px';
                header.style.background = 'var(--color-secondary)';
                grid.appendChild(header);
            });
            
            // Add empty cells for days before month starts
            for (let i = 0; i < startingDayOfWeek; i++) {
                const emptyDay = document.createElement('div');
                emptyDay.className = 'calendar-day';
                emptyDay.style.opacity = '0.3';
                grid.appendChild(emptyDay);
            }
            
            // Add days of the month
            const today = new Date();
            for (let day = 1; day <= daysInMonth; day++) {
                const dayElement = document.createElement('div');
                dayElement.className = 'calendar-day';
                dayElement.textContent = day;
                
                const currentDate = new Date(year, month, day);
                if (currentDate.toDateString() === today.toDateString()) {
                    dayElement.classList.add('today');
                }
                
                // Mark completed days (for demo purposes, mark random days as completed)
                if (Math.random() > 0.7 && day < today.getDate()) {
                    dayElement.classList.add('completed');
                }
                
                grid.appendChild(dayElement);
            }
        }
    }

    navigateCalendar(direction) {
        const currentMonth = document.querySelector('.calendar-month');
        if (!currentMonth) return;
        
        const currentText = currentMonth.textContent;
        const [monthName, yearStr] = currentText.split(' ');
        const year = parseInt(yearStr);
        const monthIndex = ['January', 'February', 'March', 'April', 'May', 'June',
                           'July', 'August', 'September', 'October', 'November', 'December']
                           .indexOf(monthName);
        
        let newYear = year;
        let newMonth = monthIndex + direction;
        
        if (newMonth < 0) {
            newMonth = 11;
            newYear--;
        } else if (newMonth > 11) {
            newMonth = 0;
            newYear++;
        }
        
        this.renderCalendar(newYear, newMonth);
    }

    // Resources functionality
    loadResources() {
        this.loadBookmarks();
        this.loadNotes();
    }

    loadBookmarks() {
        const container = document.getElementById('bookmarks-list');
        if (!container) return;
        
        if (this.userData.bookmarks.length === 0) {
            container.innerHTML = '<p class="empty-state">No bookmarks yet. Start learning and bookmark important resources!</p>';
            return;
        }
        
        container.innerHTML = this.userData.bookmarks.map(bookmark => `
            <div class="resource-item">
                <div class="resource-info">
                    <div class="resource-content">
                        <h4>${bookmark.title}</h4>
                        <p>Added on ${new Date(bookmark.addedAt).toLocaleDateString()}</p>
                    </div>
                </div>
                <div class="resource-actions">
                    <button class="btn btn--sm btn--outline" onclick="window.learningSystem.openResource('${bookmark.url}')">
                        Open
                    </button>
                    <button class="btn btn--sm btn--secondary" onclick="window.learningSystem.removeBookmark('${bookmark.id}')">
                        Remove
                    </button>
                </div>
            </div>
        `).join('');
    }

    loadNotes() {
        const container = document.getElementById('notes-list');
        if (!container) return;
        
        const notes = Object.entries(this.userData.notes);
        
        if (notes.length === 0) {
            container.innerHTML = '<p class="empty-state">No notes yet. Take notes while studying topics!</p>';
            return;
        }
        
        container.innerHTML = notes.map(([topicId, note]) => `
            <div class="resource-item">
                <div class="resource-info">
                    <div class="resource-content">
                        <h4>${note.title}</h4>
                        <p>Last modified: ${new Date(note.lastModified).toLocaleDateString()}</p>
                    </div>
                </div>
                <div class="resource-actions">
                    <button class="btn btn--sm btn--outline" onclick="window.learningSystem.openNoteModal('${topicId}')">
                        Edit
                    </button>
                    <button class="btn btn--sm btn--secondary" onclick="window.learningSystem.deleteNote('${topicId}')">
                        Delete
                    </button>
                </div>
            </div>
        `).join('');
    }

    removeBookmark(bookmarkId) {
        this.userData.bookmarks = this.userData.bookmarks.filter(b => b.id !== bookmarkId);
        this.saveUserData();
        this.loadBookmarks();
        this.showToast('Bookmark removed');
    }

    deleteNote(topicId) {
        delete this.userData.notes[topicId];
        this.saveUserData();
        this.loadNotes();
        this.showToast('Note deleted');
    }

    filterResources(filter) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.querySelector(`[data-filter="${filter}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
        
        // Filter logic would go here
        this.showToast(`Filtered by: ${filter}`);
    }

    // Theme functionality
    toggleTheme() {
        console.log('Toggling theme');
        const currentTheme = this.userData.settings.theme;
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        this.userData.settings.theme = newTheme;
        this.saveUserData();
        this.applyTheme();
        this.showToast(`Switched to ${newTheme} theme`);
    }

    applyTheme() {
        const theme = this.userData.settings.theme;
        document.documentElement.setAttribute('data-color-scheme', theme);
        
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }

    // Streak functionality
    updateStreak() {
        const today = new Date().toDateString();
        const lastStudyDate = this.userData.streakData.lastStudyDate;
        
        if (lastStudyDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            
            if (lastStudyDate === yesterday.toDateString()) {
                this.userData.streakData.current++;
            } else if (lastStudyDate !== today) {
                this.userData.streakData.current = 1;
            }
            
            this.userData.streakData.lastStudyDate = today;
            this.userData.streakData.longest = Math.max(
                this.userData.streakData.longest,
                this.userData.streakData.current
            );
            
            this.saveUserData();
            this.updateStreakDisplay();
        }
    }

    updateStreakDisplay() {
        const streakCount = document.querySelector('.streak-count');
        if (streakCount) {
            streakCount.textContent = this.userData.streakData.current;
        }
    }

    // Modal functionality
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    showToast(message) {
        const toast = document.getElementById('success-toast');
        const messageElement = toast ? toast.querySelector('.toast__message') : null;
        
        if (messageElement) {
            messageElement.textContent = message;
            toast.classList.remove('hidden');
            
            setTimeout(() => {
                toast.classList.add('hidden');
            }, 3000);
        } else {
            // Fallback to console if toast not available
            console.log('Toast:', message);
        }
    }

    // Utility functions
    getCurrentDay() {
        return this.curriculumData.dsa.modules[0].dailyPlans[0];
    }

    getCurrentDayTopics() {
        return this.getCurrentDay().topics;
    }

    getTopicById(topicId) {
        return this.getCurrentDayTopics().find(topic => topic.id === topicId);
    }

    getTotalStudyTime() {
        return Object.values(this.userData.studyTime).reduce((total, time) => total + time, 0);
    }

    getAverageQuizScore() {
        const scores = Object.values(this.userData.quizScores);
        if (scores.length === 0) return 0;
        return Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
    }

    formatTime(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${hours}h ${mins}m`;
    }

    // Data persistence - simplified for demo since localStorage is not available
    loadUserData() {
        // In a real app, this would load from localStorage or a backend
        // For demo purposes, we'll use the initialized data
    }

    saveUserData() {
        // In a real app, this would save to localStorage or a backend
        // For demo purposes, we'll just keep the data in memory
        console.log('User data would be saved:', this.userData);
    }
}

// Initialize the learning system
document.addEventListener('DOMContentLoaded', function() {
    window.learningSystem = new SoloLearningSystem();
    window.learningSystem.init();
});

// Fallback for immediate execution if DOM is already loaded
if (document.readyState !== 'loading') {
    window.learningSystem = new SoloLearningSystem();
    window.learningSystem.init();
}