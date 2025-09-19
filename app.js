// Solo Learning System - RPG Learning Tracker
class SoloLearningSystem {
    constructor() {
        this.gameData = {
            "player": {
                "level": 1,
                "xp": 0,
                "xpToNext": 1000,
                "totalXp": 0,
                "coins": 100,
                "stats": {
                    "intelligence": 10,
                    "focus": 10,
                    "consistency": 10,
                    "problemSolving": 10
                },
                "currentStreak": 0,
                "longestStreak": 0,
                "titles": ["Novice Learner"],
                "currentTitle": "Novice Learner"
            },
            "programs": {
                "dsa": {
                    "name": "Algorithm Mastery Path",
                    "icon": "🗡️",
                    "days": 95,
                    "color": "#10B981",
                    "description": "Master the sword of algorithms and the shield of data structures",
                    "modules": [
                        {
                            "name": "Foundation Arts",
                            "days": 14,
                            "topics": ["Big O Mastery", "Array Techniques", "String Manipulation", "Pointer Methods"],
                            "skills": ["Time Analysis", "Space Optimization", "Pattern Recognition"]
                        },
                        {
                            "name": "Tree & Graph Mastery",
                            "days": 28,
                            "topics": ["Binary Tree Arts", "Graph Traversal", "Pathfinding", "Tree DP"],
                            "skills": ["Tree Visualization", "Graph Theory", "Shortest Path"]
                        },
                        {
                            "name": "Dynamic Programming Sage",
                            "days": 28,
                            "topics": ["1D DP Patterns", "2D DP Mastery", "Advanced Optimization", "State Machines"],
                            "skills": ["Pattern Recognition", "State Transition", "Optimization"]
                        },
                        {
                            "name": "Advanced Combat Techniques",
                            "days": 25,
                            "topics": ["Heap Mastery", "Trie Construction", "Union-Find", "Advanced Structures"],
                            "skills": ["Priority Queues", "String Processing", "Connectivity"]
                        }
                    ]
                },
                "systemDesign": {
                    "name": "Architecture Architect Path", 
                    "icon": "🏛️",
                    "days": 99,
                    "color": "#F59E0B",
                    "description": "Build the foundations of scalable digital empires",
                    "modules": [
                        {
                            "name": "Foundation Stones",
                            "days": 21,
                            "topics": ["Scalability Principles", "Load Distribution", "Caching Strategies", "Database Fundamentals"],
                            "skills": ["System Thinking", "Performance Optimization", "Reliability"]
                        },
                        {
                            "name": "Distributed Empire",
                            "days": 28,
                            "topics": ["Microservice Architecture", "Message Systems", "Consistency Models", "Fault Tolerance"],
                            "skills": ["Service Design", "Communication Patterns", "Resilience"]
                        },
                        {
                            "name": "Legendary Systems",
                            "days": 28,
                            "topics": ["Social Platform Design", "Video Streaming", "Chat Systems", "E-commerce"],
                            "skills": ["Case Study Analysis", "Real-world Application", "Trade-offs"]
                        },
                        {
                            "name": "Master Architect",
                            "days": 22,
                            "topics": ["Security Design", "Monitoring Systems", "Cloud Architecture", "Interview Mastery"],
                            "skills": ["Security Patterns", "Observability", "Cloud Services"]
                        }
                    ]
                },
                "ai": {
                    "name": "Intelligence Augmentation Path",
                    "icon": "🧠",
                    "days": 105,
                    "color": "#3B82F6", 
                    "description": "Harness the power of artificial intelligence and machine learning",
                    "modules": [
                        {
                            "name": "Mathematical Foundations",
                            "days": 28,
                            "topics": ["Linear Algebra", "Calculus Mastery", "Probability Theory", "Optimization Methods"],
                            "skills": ["Mathematical Reasoning", "Statistical Analysis", "Optimization"]
                        },
                        {
                            "name": "Machine Learning Arts",
                            "days": 28,
                            "topics": ["Supervised Learning", "Unsupervised Learning", "Model Evaluation", "Feature Engineering"],
                            "skills": ["Model Selection", "Data Processing", "Evaluation Metrics"]
                        },
                        {
                            "name": "Deep Learning Mastery",
                            "days": 35,
                            "topics": ["Neural Networks", "Convolutional Networks", "Recurrent Networks", "Transformer Architecture"],
                            "skills": ["Deep Architecture", "Computer Vision", "Sequential Modeling"]
                        },
                        {
                            "name": "AI Specialization",
                            "days": 14,
                            "topics": ["Natural Language Processing", "Computer Vision", "Reinforcement Learning"],
                            "skills": ["Language Understanding", "Image Processing", "Decision Making"]
                        }
                    ]
                }
            },
            "quests": {
                "daily": [
                    {
                        "id": "daily_study",
                        "title": "Daily Training Regiment", 
                        "description": "Complete 6 hours of focused study",
                        "xpReward": 100,
                        "coinReward": 10,
                        "requirements": {"studyHours": 6},
                        "completed": false
                    },
                    {
                        "id": "topic_mastery",
                        "title": "Topic Mastery Challenge",
                        "description": "Complete all topics for today with 100% accuracy",
                        "xpReward": 150,
                        "coinReward": 15,
                        "requirements": {"topicsCompleted": "all", "accuracy": 100},
                        "completed": false
                    }
                ],
                "weekly": [
                    {
                        "id": "consistency_master",
                        "title": "Consistency Master",
                        "description": "Study every day this week",
                        "xpReward": 500,
                        "coinReward": 50,
                        "requirements": {"dailyStreak": 7},
                        "completed": false
                    }
                ]
            },
            "achievements": [
                {"id": "first_level", "title": "First Steps", "description": "Reach Level 2", "unlocked": false, "icon": "🌟"},
                {"id": "week_warrior", "title": "Week Warrior", "description": "Study for 7 consecutive days", "unlocked": false, "icon": "⚔️"},
                {"id": "algorithm_slayer", "title": "Algorithm Slayer", "description": "Complete 100 DSA problems", "unlocked": false, "icon": "🗡️"},
                {"id": "system_architect", "title": "System Architect", "description": "Design 10 systems", "unlocked": false, "icon": "🏗️"},
                {"id": "ai_master", "title": "AI Master", "description": "Build 5 ML models", "unlocked": false, "icon": "🤖"}
            ],
            "store": {
                "powerups": [
                    {"id": "double_xp", "name": "2x XP Boost", "description": "Double XP for 1 day", "price": 50, "duration": "1day", "icon": "⚡"},
                    {"id": "hint_system", "name": "Problem Hint", "description": "Get hints for difficult problems", "price": 25, "uses": 5, "icon": "💡"},
                    {"id": "extra_time", "name": "Focus Extension", "description": "Extend daily study goal by 2 hours", "price": 30, "duration": "1day", "icon": "⏰"}
                ],
                "cosmetics": [
                    {"id": "blue_theme", "name": "Azure Interface", "description": "Blue Solo Leveling theme", "price": 100, "icon": "🎨"},
                    {"id": "dark_mode", "name": "Shadow Mode", "description": "Dark theme interface", "price": 75, "icon": "🌙"}
                ],
                "skills": [
                    {"id": "pattern_master", "name": "Pattern Master", "description": "Unlock advanced pattern recognition", "price": 200, "icon": "🔮"}
                ]
            },
            "inventory": {
                "powerups": {},
                "cosmetics": {},
                "skills": {}
            },
            "progress": {
                "currentDay": 1,
                "completedDays": 0,
                "currentPath": "dsa",
                "studyHours": {},
                "completedTopics": {},
                "customTopics": {}
            }
        };

        this.currentDay = 1;
        this.currentView = 'player';
        
        this.loadGameData();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updatePlayerView();
        this.updateQuestsView();
        this.updateInventoryView();
        this.updateStoreView();
        this.updateAchievementsView();
        
        // Show welcome message after everything is set up
        setTimeout(() => {
            this.showSystemMessage("Welcome to the Solo Learning System! Your journey to become a legendary developer begins now.");
        }, 500);
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav__btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchView(e.target.dataset.view);
            });
        });

        // Quest completion
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('quest-complete-btn')) {
                e.preventDefault();
                const questId = e.target.dataset.questId;
                this.completeQuest(questId);
            }
        });

        // Store purchases
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('buy-btn')) {
                e.preventDefault();
                const itemId = e.target.dataset.itemId;
                const itemType = e.target.dataset.itemType;
                this.purchaseItem(itemId, itemType);
            }
        });

        // Item usage
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('use-btn')) {
                e.preventDefault();
                const itemId = e.target.dataset.itemId;
                this.useItem(itemId);
            }
        });

        // Dungeon entry
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('dungeon-btn')) {
                e.preventDefault();
                const dungeonType = e.target.dataset.dungeon;
                if (dungeonType) {
                    this.enterDungeon(dungeonType);
                }
            }
        });

        // System message handling
        this.setupSystemMessageHandlers();

        // Auto-save every 30 seconds
        setInterval(() => {
            this.saveGameData();
        }, 30000);
    }

    setupSystemMessageHandlers() {
        // Handle system message close button
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('system-message__btn')) {
                e.preventDefault();
                e.stopPropagation();
                this.hideSystemMessage();
            }
        });

        // Handle clicking outside system message
        document.addEventListener('click', (e) => {
            const systemMessage = document.getElementById('system-message');
            if (systemMessage && !systemMessage.classList.contains('hidden')) {
                if (e.target === systemMessage) {
                    this.hideSystemMessage();
                }
            }
        });

        // Handle escape key for system message
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const systemMessage = document.getElementById('system-message');
                if (systemMessage && !systemMessage.classList.contains('hidden')) {
                    this.hideSystemMessage();
                }
            }
        });
    }

    loadGameData() {
        const saved = localStorage.getItem('soloLearningData');
        if (saved) {
            try {
                const savedData = JSON.parse(saved);
                this.gameData = { ...this.gameData, ...savedData };
            } catch (e) {
                console.warn('Failed to load game data, using defaults');
            }
        }
    }

    saveGameData() {
        try {
            localStorage.setItem('soloLearningData', JSON.stringify(this.gameData));
        } catch (e) {
            console.warn('Failed to save game data');
        }
    }

    switchView(viewName) {
        // Update navigation
        document.querySelectorAll('.nav__btn').forEach(btn => {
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
        const targetView = document.getElementById(viewName);
        if (targetView) {
            targetView.classList.add('active');
        }

        this.currentView = viewName;

        // Update view-specific content
        switch(viewName) {
            case 'player':
                this.updatePlayerView();
                break;
            case 'quests':
                this.updateQuestsView();
                break;
            case 'inventory':
                this.updateInventoryView();
                break;
            case 'store':
                this.updateStoreView();
                break;
            case 'achievements':
                this.updateAchievementsView();
                break;
        }
    }

    updatePlayerView() {
        const player = this.gameData.player;
        
        // Update player info
        document.getElementById('player-level').textContent = player.level;
        document.getElementById('player-title').textContent = player.currentTitle;
        document.getElementById('current-xp').textContent = player.xp;
        document.getElementById('max-xp').textContent = player.xpToNext;
        document.getElementById('player-coins').textContent = player.coins;

        // Update XP bar
        const xpProgress = (player.xp / player.xpToNext) * 100;
        document.getElementById('xp-fill').style.width = `${xpProgress}%`;

        // Update stats
        this.updatePlayerStats();
        this.updateLearningPaths();
    }

    updatePlayerStats() {
        const stats = this.gameData.player.stats;
        
        Object.keys(stats).forEach(statName => {
            const value = stats[statName];
            const statElement = document.getElementById(`${statName.toLowerCase().replace(/([A-Z])/g, '-$1').replace(/^-/, '')}-stat`);
            if (statElement) {
                statElement.textContent = value;
                const statBar = statElement.parentElement.querySelector('.stat-fill');
                if (statBar) {
                    statBar.style.width = `${Math.min((value / 100) * 100, 100)}%`;
                }
            }
        });
    }

    updateLearningPaths() {
        const progress = this.gameData.progress;
        const programs = this.gameData.programs;

        // DSA Path
        const dsaProgress = Math.min((progress.completedDays / programs.dsa.days) * 100, 100);
        document.getElementById('dsa-progress').style.width = `${dsaProgress}%`;
        document.getElementById('dsa-days').textContent = Math.min(progress.completedDays, programs.dsa.days);

        // System Design Path
        const systemStart = programs.dsa.days;
        const systemCompleted = Math.max(0, progress.completedDays - systemStart);
        const systemProgress = Math.min((systemCompleted / programs.systemDesign.days) * 100, 100);
        document.getElementById('system-progress').style.width = `${systemProgress}%`;
        document.getElementById('system-days').textContent = systemCompleted;

        // AI Path
        const aiStart = systemStart + programs.systemDesign.days;
        const aiCompleted = Math.max(0, progress.completedDays - aiStart);
        const aiProgress = Math.min((aiCompleted / programs.ai.days) * 100, 100);
        document.getElementById('ai-progress').style.width = `${aiProgress}%`;
        document.getElementById('ai-days').textContent = aiCompleted;

        // Update path statuses
        const paths = document.querySelectorAll('.path-card');
        paths.forEach(path => {
            path.classList.remove('active-path');
            if (path.classList.contains('dsa-path')) {
                if (progress.currentPath === 'dsa' || progress.completedDays < programs.dsa.days) {
                    path.classList.add('active-path');
                    path.classList.remove('locked-path');
                }
            } else if (path.classList.contains('system-path')) {
                if (progress.completedDays >= programs.dsa.days) {
                    path.classList.remove('locked-path');
                    if (progress.currentPath === 'systemDesign') {
                        path.classList.add('active-path');
                    }
                }
            } else if (path.classList.contains('ai-path')) {
                if (progress.completedDays >= programs.dsa.days + programs.systemDesign.days) {
                    path.classList.remove('locked-path');
                    if (progress.currentPath === 'ai') {
                        path.classList.add('active-path');
                    }
                }
            }
        });
    }

    updateQuestsView() {
        const today = new Date();
        document.getElementById('quest-date').textContent = `Day ${this.gameData.progress.currentDay} - ${today.toLocaleDateString()}`;

        // Update today's quest
        this.updateTodaysQuest();
        this.updateDailyQuests();
        this.updateWeeklyQuests();
    }

    updateTodaysQuest() {
        const currentPath = this.getCurrentPath();
        const currentModule = this.getCurrentModule();
        
        const questHTML = `
            <div class="quest-item">
                <div class="quest-info">
                    <div class="quest-title">${currentPath.name} - ${currentModule.name}</div>
                    <div class="quest-description">Master today's topics: ${currentModule.topics.slice(0, 2).join(', ')}</div>
                    <div class="quest-requirements">
                        <div>📚 Study 6 hours</div>
                        <div>✅ Complete all topics</div>
                        <div>🎯 Maintain focus</div>
                    </div>
                </div>
                <div class="quest-rewards">
                    <div class="quest-reward">+200 XP</div>
                    <div class="quest-reward">+20 💎</div>
                    <button class="quest-complete-btn" data-quest-id="today-main">Complete Quest</button>
                </div>
            </div>
        `;

        document.getElementById('todays-quest').innerHTML = questHTML;
    }

    updateDailyQuests() {
        const dailyQuests = this.gameData.quests.daily;
        const questsHTML = dailyQuests.map(quest => `
            <div class="quest-item ${quest.completed ? 'completed' : ''}">
                <div class="quest-info">
                    <div class="quest-title">${quest.title}</div>
                    <div class="quest-description">${quest.description}</div>
                </div>
                <div class="quest-rewards">
                    <div class="quest-reward">+${quest.xpReward} XP</div>
                    <div class="quest-reward">+${quest.coinReward} 💎</div>
                    ${!quest.completed ? `<button class="quest-complete-btn" data-quest-id="${quest.id}">Complete</button>` : '<div class="status status--success">Completed</div>'}
                </div>
            </div>
        `).join('');

        document.getElementById('daily-quests').innerHTML = questsHTML;
    }

    updateWeeklyQuests() {
        const weeklyQuests = this.gameData.quests.weekly;
        const questsHTML = weeklyQuests.map(quest => `
            <div class="quest-item ${quest.completed ? 'completed' : ''}">
                <div class="quest-info">
                    <div class="quest-title">${quest.title}</div>
                    <div class="quest-description">${quest.description}</div>
                </div>
                <div class="quest-rewards">
                    <div class="quest-reward">+${quest.xpReward} XP</div>
                    <div class="quest-reward">+${quest.coinReward} 💎</div>
                    ${!quest.completed ? `<button class="quest-complete-btn" data-quest-id="${quest.id}">Complete</button>` : '<div class="status status--success">Completed</div>'}
                </div>
            </div>
        `).join('');

        document.getElementById('weekly-quests').innerHTML = questsHTML;
    }

    updateInventoryView() {
        document.getElementById('inventory-coins').textContent = this.gameData.player.coins;

        // Update active power-ups
        const activePowerups = Object.values(this.gameData.inventory.powerups);
        const activePowerupsHTML = activePowerups.length > 0 
            ? activePowerups.map(item => this.createInventoryItemHTML(item)).join('')
            : '<div class="inventory-empty">No active power-ups</div>';
        
        document.getElementById('active-powerups').innerHTML = activePowerupsHTML;

        // Update all inventory items
        const allItems = [
            ...Object.values(this.gameData.inventory.powerups),
            ...Object.values(this.gameData.inventory.cosmetics),
            ...Object.values(this.gameData.inventory.skills)
        ];

        const inventoryHTML = allItems.length > 0
            ? allItems.map(item => this.createInventoryItemHTML(item)).join('')
            : '<div class="inventory-empty">Your inventory is empty. Visit the store to purchase items!</div>';

        document.getElementById('inventory-items').innerHTML = inventoryHTML;
    }

    updateStoreView() {
        document.getElementById('store-coins').textContent = this.gameData.player.coins;

        // Update power-ups
        const powerupsHTML = this.gameData.store.powerups.map(item => this.createStoreItemHTML(item, 'powerups')).join('');
        document.getElementById('powerups-store').innerHTML = powerupsHTML;

        // Update cosmetics
        const cosmeticsHTML = this.gameData.store.cosmetics.map(item => this.createStoreItemHTML(item, 'cosmetics')).join('');
        document.getElementById('cosmetics-store').innerHTML = cosmeticsHTML;

        // Update skills
        const skillsHTML = this.gameData.store.skills.map(item => this.createStoreItemHTML(item, 'skills')).join('');
        document.getElementById('skills-store').innerHTML = skillsHTML;
    }

    updateAchievementsView() {
        const achievementsHTML = this.gameData.achievements.map(achievement => `
            <div class="achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}">
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-title">${achievement.title}</div>
                <div class="achievement-description">${achievement.description}</div>
            </div>
        `).join('');

        document.getElementById('achievements-grid').innerHTML = achievementsHTML;
    }

    createStoreItemHTML(item, type) {
        const canAfford = this.gameData.player.coins >= item.price;
        const isOwned = this.gameData.inventory[type] && this.gameData.inventory[type][item.id];

        return `
            <div class="store-item">
                <div class="item-icon">${item.icon}</div>
                <div class="item-name">${item.name}</div>
                <div class="item-description">${item.description}</div>
                <div class="item-price">💎 ${item.price}</div>
                <button class="buy-btn" 
                        data-item-id="${item.id}" 
                        data-item-type="${type}"
                        ${!canAfford || isOwned ? 'disabled' : ''}>
                    ${isOwned ? 'Owned' : canAfford ? 'Purchase' : 'Insufficient Funds'}
                </button>
            </div>
        `;
    }

    createInventoryItemHTML(item) {
        return `
            <div class="item-card">
                <div class="item-icon">${item.icon}</div>
                <div class="item-name">${item.name}</div>
                <div class="item-description">${item.description}</div>
                ${item.uses !== undefined ? `<div class="item-uses">Uses: ${item.uses}</div>` : ''}
                <button class="use-btn" data-item-id="${item.id}">Use Item</button>
            </div>
        `;
    }

    completeQuest(questId) {
        if (questId === 'today-main') {
            // Complete main daily quest
            this.awardXP(200);
            this.awardCoins(20);
            this.gameData.progress.completedDays++;
            this.gameData.player.currentStreak++;
            this.showSystemMessage("Quest completed! You've grown stronger!");
            this.checkLevelUp();
            this.checkAchievements();
        } else {
            // Find and complete the quest
            let quest = this.gameData.quests.daily.find(q => q.id === questId);
            if (!quest) {
                quest = this.gameData.quests.weekly.find(q => q.id === questId);
            }
            
            if (quest && !quest.completed) {
                quest.completed = true;
                this.awardXP(quest.xpReward);
                this.awardCoins(quest.coinReward);
                this.showSystemMessage(`Quest "${quest.title}" completed!`);
                this.checkLevelUp();
            }
        }

        this.saveGameData();
        this.updatePlayerView();
        this.updateQuestsView();
    }

    purchaseItem(itemId, itemType) {
        const storeSection = this.gameData.store[itemType];
        const item = storeSection.find(i => i.id === itemId);
        
        if (!item || this.gameData.player.coins < item.price) {
            this.showSystemMessage("Insufficient funds!");
            return;
        }

        if (this.gameData.inventory[itemType][itemId]) {
            this.showSystemMessage("You already own this item!");
            return;
        }

        // Purchase the item
        this.gameData.player.coins -= item.price;
        this.gameData.inventory[itemType][itemId] = { ...item };
        
        this.showSystemMessage(`Successfully purchased ${item.name}!`);
        this.saveGameData();
        this.updateStoreView();
        this.updateInventoryView();
        this.updatePlayerView();
    }

    useItem(itemId) {
        // Find the item in inventory
        let item = null;
        let itemType = null;

        for (const type of ['powerups', 'cosmetics', 'skills']) {
            if (this.gameData.inventory[type][itemId]) {
                item = this.gameData.inventory[type][itemId];
                itemType = type;
                break;
            }
        }

        if (!item) return;

        // Apply item effect
        switch (itemId) {
            case 'double_xp':
                this.showSystemMessage("2x XP boost activated for 1 day!");
                break;
            case 'hint_system':
                if (item.uses > 0) {
                    item.uses--;
                    this.showSystemMessage("Hint system activated! You gained insight.");
                }
                break;
            case 'extra_time':
                this.showSystemMessage("Focus extension activated! 2 extra hours available.");
                break;
        }

        // Remove item if it has no uses left
        if (item.uses !== undefined && item.uses <= 0) {
            delete this.gameData.inventory[itemType][itemId];
        }

        this.saveGameData();
        this.updateInventoryView();
    }

    enterDungeon(dungeonType) {
        const rewards = {
            'beginner': { xp: 200, coins: 25 },
            'intermediate': { xp: 500, coins: 50 },
            'master': { xp: 1000, coins: 100 }
        };

        const reward = rewards[dungeonType];
        if (reward) {
            this.awardXP(reward.xp);
            this.awardCoins(reward.coins);
            this.showSystemMessage(`Dungeon cleared! You've proven your strength and gained valuable experience!`);
            this.checkLevelUp();
        }

        this.saveGameData();
        this.updatePlayerView();
    }

    awardXP(amount) {
        this.gameData.player.xp += amount;
        this.gameData.player.totalXp += amount;
    }

    awardCoins(amount) {
        this.gameData.player.coins += amount;
    }

    checkLevelUp() {
        const player = this.gameData.player;
        while (player.xp >= player.xpToNext) {
            player.xp -= player.xpToNext;
            player.level++;
            player.xpToNext = Math.floor(player.xpToNext * 1.2);
            
            // Increase stats
            player.stats.intelligence += 2;
            player.stats.focus += 2;
            player.stats.consistency += 1;
            player.stats.problemSolving += 2;
            
            this.showSystemMessage(`🎉 LEVEL UP! You are now Level ${player.level}!`);
            this.checkAchievements();
        }
    }

    checkAchievements() {
        const player = this.gameData.player;
        const progress = this.gameData.progress;

        this.gameData.achievements.forEach(achievement => {
            if (achievement.unlocked) return;

            let shouldUnlock = false;

            switch (achievement.id) {
                case 'first_level':
                    shouldUnlock = player.level >= 2;
                    break;
                case 'week_warrior':
                    shouldUnlock = player.currentStreak >= 7;
                    break;
                case 'algorithm_slayer':
                    shouldUnlock = progress.completedDays >= 50; // Simplified
                    break;
                case 'system_architect':
                    shouldUnlock = progress.completedDays >= 150; // Simplified
                    break;
                case 'ai_master':
                    shouldUnlock = progress.completedDays >= 250; // Simplified
                    break;
            }

            if (shouldUnlock) {
                achievement.unlocked = true;
                this.showSystemMessage(`🏆 Achievement Unlocked: ${achievement.title}!`);
                
                // Award bonus for achievement
                this.awardXP(100);
                this.awardCoins(50);
            }
        });
    }

    getCurrentPath() {
        const progress = this.gameData.progress;
        const programs = this.gameData.programs;

        if (progress.completedDays < programs.dsa.days) {
            return programs.dsa;
        } else if (progress.completedDays < programs.dsa.days + programs.systemDesign.days) {
            return programs.systemDesign;
        } else {
            return programs.ai;
        }
    }

    getCurrentModule() {
        const currentPath = this.getCurrentPath();
        const progress = this.gameData.progress;
        
        let dayInPath = progress.completedDays;
        if (currentPath === this.gameData.programs.systemDesign) {
            dayInPath -= this.gameData.programs.dsa.days;
        } else if (currentPath === this.gameData.programs.ai) {
            dayInPath -= (this.gameData.programs.dsa.days + this.gameData.programs.systemDesign.days);
        }

        let currentDay = Math.max(1, dayInPath + 1);
        let accumulated = 0;

        for (const module of currentPath.modules) {
            if (currentDay <= accumulated + module.days) {
                return module;
            }
            accumulated += module.days;
        }

        return currentPath.modules[currentPath.modules.length - 1];
    }

    showSystemMessage(text) {
        const messageEl = document.getElementById('system-message');
        const textEl = document.getElementById('system-message-text');
        
        if (messageEl && textEl) {
            textEl.textContent = text;
            messageEl.classList.remove('hidden');
        }
    }

    hideSystemMessage() {
        const messageEl = document.getElementById('system-message');
        if (messageEl) {
            messageEl.classList.add('hidden');
        }
    }
}

// Initialize the application
let soloSystem;
var isNonneed = true;
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        soloSystem = new SoloLearningSystem();
    });
} else {
    soloSystem = new SoloLearningSystem();
}
  function closeSystemMessage() {
    debugger;
    const popup = document.getElementById("system-message");
    if (popup) {
      popup.classList.add("hidden");
    }
  }