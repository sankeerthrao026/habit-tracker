

const STORAGE_KEY = "ascendHabits";


function getHabits() {
    const data = localStorage.getItem(STORAGE_KEY);
    
    return data ? JSON.parse(data) : [];
}


function saveHabits(habits) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}


function addHabit(name, goal) {
    const habits = getHabits();
    const newHabit = {
        id: Date.now(), 
        name: name,
        goal: parseInt(goal) || 30,
        streak: 0,
        lastCompleted: null
    };
    habits.push(newHabit);
    saveHabits(habits);
    return newHabit;
}


function toggleHabit(id) {
    const habits = getHabits();
    
    const today = new Date().toISOString().split('T')[0];
    const habitIndex = habits.findIndex(h => h.id === id);

    if (habitIndex > -1) {
        const habit = habits[habitIndex];
        
        
        if (habit.lastCompleted !== today) {
            habit.streak += 1;
            habit.lastCompleted = today;
        }
        saveHabits(habits);
    }
    return habits;
}


function getPlayerStats() {
    const habits = getHabits();
    const totalStreaks = habits.reduce((sum, h) => sum + h.streak, 0);
    
    const totalXP = totalStreaks * 10;
    const currentLevel = Math.floor(totalXP / 100) + 1;
    const nextLevelXP = currentLevel * 100;
    const progressToNextLevel = (totalXP % 100); 

    return {
        level: currentLevel,
        xp: totalXP,
        progress: progressToNextLevel,
        nextLevelXP: 100
    };
}


function getCurrentDateString() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString(undefined, options);
}


function applyTheme() {
    const hue = localStorage.getItem("ascendHue") || 245;
    document.documentElement.style.setProperty('--primary-hue', hue);
}


const PRESET_CHALLENGES = [
    { name: "Hydration Hero", goal: 30, desc: "Drink 2L of water every day for a month." },
    { name: "Focus Master", goal: 14, desc: "25 mins of deep work daily for 2 weeks." },
    { name: "Active Soul", goal: 21, desc: "Exercise for 30 mins daily for 3 weeks." }
];

window.HabitApp = {
    getHabits,
    saveHabits,
    addHabit,
    toggleHabit,
    getPlayerStats,
    getCurrentDateString,
    applyTheme,
    getChallenges: () => PRESET_CHALLENGES,
    
    
    saveMood: (mood) => {
        const moods = JSON.parse(localStorage.getItem("ascendMoods") || "{}");
        const today = new Date().toISOString().split('T')[0];
        moods[today] = mood;
        localStorage.setItem("ascendMoods", JSON.stringify(moods));
    },
    getMoods: () => JSON.parse(localStorage.getItem("ascendMoods") || "{}"),

    
    getBadges: () => {
        const habits = HabitApp.getHabits();
        const totalStreaks = habits.reduce((sum, h) => sum + h.streak, 0);
        const maxStreak = Math.max(0, ...habits.map(h => h.streak));
        
        return [
            { id: 'first-step', name: 'First Step', desc: 'Add your first habit', earned: habits.length > 0 },
            { id: 'consistency', name: 'Consistency', desc: 'Reach a 3-day streak', earned: maxStreak >= 3 },
            { id: 'habit-master', name: 'Habit Master', desc: 'Reach a 10-day streak', earned: maxStreak >= 10 },
            { id: 'dedicated', name: 'Dedicated', desc: 'Earn 500 total XP', earned: (totalStreaks * 10) >= 500 }
        ];
    }
};


applyTheme();
