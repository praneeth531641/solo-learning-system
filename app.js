// Solo Learning System
class SoloLearningSystem {
    constructor() {
        this.gameData = {
            player: {
                level: 1,
                xp: 0,
                xpToNext: 1000,
                coins: 100,
                stats: {
                    intelligence: 10,
                    focus: 10,
                    consistency: 10,
                    problemSolving: 10
                },
                currentTitle: "Novice Learner"
            },
            progress: {
                currentDay: 1,
                completedDays: 0,
                currentPath: "dsa"
            }
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateUI();
        this.showWelcomeMessage();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav__btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchView(e.target.dataset.view);
            });
        });

        // System message close
        document.querySelector('.system-message__btn')?.addEventListener('click', () => {
            this.hideSystemMessage();
        });
    }

    switchView(viewName) {
        // Update navigation
        document.querySelectorAll('.nav__btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${viewName}"]`).classList.add('active');

        // Update views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });
        document.getElementById(viewName).classList.add('active');

        // Load view-specific content
        this.loadViewContent(viewName);
    }

    loadViewContent(viewName) {
        switch(viewName) {
            case 'quests':
                this.loadQuests();
                break;
            case 'inventory':
                this.loadInventory();
                break;
            case 'store':
                this.loadStore();
                break;
            case 'achievements':
                this.loadAchievements();
                break;
        }
    }

    loadQuests() {
        const dailyQuests = document.getElementById('daily-quests');
        if (dailyQuests) {
            dailyQuests.innerHTML = `
                <div class="quest-item">
                    <div class="quest-info">
                        <div class="quest-title">Daily Training Regiment</div>
                        <div class="quest-description">Complete 6 hours of focused study</div>
                    </div>
                    <div class="quest-rewards">
                        <div class="quest-reward">⚡ 100 XP</div>
                        <div class="quest-reward">🪙 10 Coins</div>
                    </div>
                </div>
                <div class="quest-item">
                    <div class="quest-info">
                        <div class="quest-title">Topic Mastery Challenge</div>
                        <div class="quest-description">Complete all topics for today</div>
                    </div>
                    <div class="quest-rewards">
                        <div class="quest-reward">⚡ 150 XP</div>
                        <div class="quest-reward">🪙 15 Coins</div>
                    </div>
                </div>
            `;
        }

        const todaysQuest = document.getElementById('todays-quest');
        if (todaysQuest) {
            todaysQuest.innerHTML = `
                <h4>Algorithm Mastery - Foundation Arts</h4>
                <p>Today's Focus: Big O Analysis and Array Techniques</p>
                <ul style="margin-top: 1rem; color: var(--color-text-dim);">
                    <li>Study time complexity fundamentals (2 hours)</li>
                    <li>Practice array manipulation problems (2 hours)</li>
                    <li>Complete 5 LeetCode problems (2 hours)</li>
                </ul>
            `;
        }
    }

    loadInventory() {
        const inventoryItems = document.getElementById('inventory-items');
        if (inventoryItems) {
            inventoryItems.innerHTML = `
                <div class="inventory-empty">Your inventory is empty. Visit the store to purchase items!</div>
            `;
        }
    }

    loadStore() {
        const storePowerups = document.getElementById('store-powerups');
        if (storePowerups) {
            storePowerups.innerHTML = `
                <div class="store-item">
                    <div class="item-icon">⚡</div>
                    <div class="item-name">2x XP Boost</div>
                    <div class="item-description">Double XP for 1 day</div>
                    <div class="item-price">50 Coins</div>
                    <button class="btn btn--primary">Purchase</button>
                </div>
                <div class="store-item">
                    <div class="item-icon">💡</div>
                    <div class="item-name">Problem Hint</div>
                    <div class="item-description">Get hints for difficult problems</div>
                    <div class="item-price">25 Coins</div>
                    <button class="btn btn--primary">Purchase</button>
                </div>
            `;
        }
    }

    loadAchievements() {
        const achievementsGrid = document.getElementById('achievements-grid');
        if (achievementsGrid) {
            achievementsGrid.innerHTML = `
                <div class="achievement-card locked">
                    <div class="achievement-icon">🌟</div>
                    <div class="achievement-title">First Steps</div>
                    <div class="achievement-description">Reach Level 2</div>
                </div>
                <div class="achievement-card locked">
                    <div class="achievement-icon">⚔️</div>
                    <div class="achievement-title">Week Warrior</div>
                    <div class="achievement-description">Study for 7 consecutive days</div>
                </div>
                <div class="achievement-card locked">
                    <div class="achievement-icon">🗡️</div>
                    <div class="achievement-title">Algorithm Slayer</div>
                    <div class="achievement-description">Complete 100 DSA problems</div>
                </div>
            `;
        }
    }

    updateUI() {
        const player = this.gameData.player;

        // Update player info
        document.getElementById('player-level').textContent = player.level;
        document.getElementById('player-title').textContent = player.currentTitle;
        document.getElementById('current-xp').textContent = player.xp;
        document.getElementById('max-xp').textContent = player.xpToNext;
        document.getElementById('player-coins').textContent = player.coins;

        // Update coin displays in other views
        document.getElementById('inventory-coins').textContent = player.coins;
        document.getElementById('store-coins').textContent = player.coins;

        // Update XP bar
        const xpPercentage = (player.xp / player.xpToNext) * 100;
        document.getElementById('xp-fill').style.width = `${xpPercentage}%`;

        // Update stats
        Object.keys(player.stats).forEach(stat => {
            const statElement = document.getElementById(`${stat.toLowerCase().replace(/([A-Z])/g, '-$1')}-stat`);
            if (statElement) {
                statElement.textContent = player.stats[stat];
            }
        });
    }

    showSystemMessage(message) {
        const messageElement = document.getElementById('system-message-text');
        const systemMessage = document.getElementById('system-message');

        if (messageElement && systemMessage) {
            messageElement.textContent = message;
            systemMessage.classList.remove('hidden');
        }
    }

    hideSystemMessage() {
        const systemMessage = document.getElementById('system-message');
        if (systemMessage) {
            systemMessage.classList.add('hidden');
        }
    }

    showWelcomeMessage() {
        setTimeout(() => {
            this.showSystemMessage('Welcome to the Solo Learning System! Your journey to become a legendary developer begins now.');
        }, 1000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new SoloLearningSystem();
});