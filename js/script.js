// Game State
let team1Score = 0;
let team2Score = 0;
let runs = 0;
let wickets = 0;
let overs = 0;
const maxOvers = 5;
const maxWickets = 10;

// DOM Elements
const team1ScoreEl = document.getElementById('team1-score');
const team2ScoreEl = document.getElementById('team2-score');
const runsEl = document.getElementById('runs');
const wicketsEl = document.getElementById('wickets');
const oversEl = document.getElementById('overs');
const commentaryEl = document.getElementById('commentary-text');

// Event Listeners
document.getElementById('bat-button').addEventListener('click', handleBatClick);
document.getElementById('bowl-button').addEventListener('click', handleBowlClick);

// Functions
function updateScoreboard() {
    team1ScoreEl.textContent = team1Score;
    team2ScoreEl.textContent = team2Score;
    runsEl.textContent = runs;
    wicketsEl.textContent = wickets;
    oversEl.textContent = overs;
}

function handleBatClick() {
    const run = Math.floor(Math.random() * 6) + 1;
    runs += run;
    team1Score += run;
    commentaryEl.textContent = `Batsman scored ${run} run(s)!`;
    updateScoreboard();
}

function handleBowlClick() {
    const run = Math.floor(Math.random() * 6) + 1;
    team2Score += run;
    commentaryEl.textContent = `Bowler gave ${run} run(s)!`;
    overs++;
    if (overs >= maxOvers) {
        alert("Innings Over!");
    }
    updateScoreboard();
}
