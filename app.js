/* ============================================================
   JUNGLE WORD CATCH v2.1.0
   Storage keys: 'jwc_comfort', 'jwc_muted', 'jwc_leaderboard'
   ============================================================ */

// ===== WORD LISTS =====
const EASY_WORDS = [
    "cat","dog","run","jump","walk","swim","fly","hop","skip","dance",
    "sing","happy","sad","glad","mad","bad","good","great","nice","cool",
    "play","game","toy","ball","book","pen","desk","tree","sun","moon"
];

const WORD_LIST_RAW = [
    "pneumonia","quarantine","blueprint","xylophone","backpack","abduction","keyboard","flamethrower","aquarium","vortex",
    "chocolate","awkwardly","algorithm","zeppelin","architecture","bachelor","hypothesis","quartz","camouflage","jukebox",
    "syndrome","calibrate","wolverine","exaggerate","bicycle","phenomenon","dinosaur","labyrinth","umbrella","monarchy",
    "snapshot","abbreviate","equinox","juxtapose","battery","rhinestone","vegetable","horizon","bizarre","cascade",
    "xenophobia","footprint","ambiguous","whirlwind","kitchen","subterranean","gyroscope","paradox","zoology","catalyst",
    "blackjack","encyclopedia","vacuum","trapezoid","hurricane","microphone","abyssal","mosaic","quicksilver","backpacker",
    "symmetry","altitude","jigsaw","photograph","oblique","carnival","waltz","emerald","syntax","junction",
    "parachuting","zealot","backbone","orchestra","sphinx","ambergris","telescope","fjord","glacier","voyage",
    "brisket","chameleon","quicksand","notebook","hexagon","radiant","bypasses","mnemonic","volcano","alphabet",
    "turbulence","coyote","knapsack","silhouette","xylem","barricade","phantom","ozone","journalist","bravery",
    "yakitori","lantern","aberration","quartzite","monolith","swiftness","hazard","cinnamon","jockey","echoing",
    "vigilance","astronomy","whiskey","parapet","zenith","spectrum","gallantry","quizzical","exotic","boulder",
    "magnetism","yawning","clarinet","pyramids","abruptly","velvet","octopus","canyon","juggernaut","trilogy",
    "whistle","azimuth","barometer","xenon","palace","gargoyle","quiver","neptune","chisel","bramble",
    "voyager","inkwell","jamboree","abstract","tornado","hyacinth","bazaar","wombat","culprit","zealous",
    "calendar","phosphorus","garnet","quinine","exile","bulldog","mirage","yonder","caterpillar","jovial",
    "briskly","octagon","whisper","amethyst","kaleidoscope","vector","balcony","zephyr","chronicle","pioneer",
    "gossip","quorum","nestled","exquisite","buffalo","monsoon","yield","cider","jubilant","bronze",
    "oasis","whirlpool","anchor","knighthood","verbatim","banjo","zesty","citadel","platoon","gravity",
    "quota","noodle","expedition","bunker","mural","yogurt","juncture","brutal","obelisk","wildfire",
    "apricot","koala","vanguard","barrel","zodiac","cobalt","plumber","gremlin","quilt","novice",
    "explosion","burrow","myth","yucca","cobra","jester","bubble","odyssey","wizardry","archive",
    "kraken","vanity","beacon","zombie","comet","poetic","grotesque","quaint","nursery","exterior",
    "bustle","mystic","coral","jewel","bucket","omen","wobble","atlas","kiosk","vapor",
    "beaver","zonal","cottage","polar","gullible","quack","nylon","extract","butter","marrow",
    "yodel","cradle","jingle","budget","opera","wolfram","avalanche","kayak","velour","beetle",
    "zoom","crater","pollen","gypsy","quail","nymph","eyebrow","button","mason","yolk",
    "crevice","buffet","orbit","awning","kennel","venom","bellow","zither","crimson","ponder",
    "habitat","quake","veranda","bench","zinnia","crucial","jolt","bugle","orchard","woodland",
    "azure","kiln","verdict","beret","zigzag","crystal","portal","harbor","qualify","oboe",
    "kimono","vesper","berry","zloty","cushion","joust","bulb","organ","woolen","axiom",
    "kindle","vessel","birch","zone","cypress","poster","harmony","quality","ocean","kinetic",
    "vestige","bisect","zucchetto","dagger","bulge","origin","wrestle","badge","kingdom","veteran",
    "bison","zygote","dahlia","potion","harvest","quantum","octave","viaduct","blade","zany",
    "dampen","juggle","bullet","otter","wrinkle","ballet","vibrate","blame","zebra","dancer",
    "pouch","hatch","quarry","oddball","kitten","vicious","blank","daring","junta","bumper",
    "outlaw","wrist","bamboo","knack","victim","blast","dazzle","power","haven","quart",
    "offbeat","knead","victory","blaze","debris","juries","bundle","outlet","writer","banner",
    "kneel","video","bleach","zero","decade","prawn","quash","officer","knife","vigil",
    "bleed","zest","decent","bungee","output","writing","banquet","knight","vigor","blend",
    "zeta","decoy","praxis","healer","quaver","ogre","knit","village","bless","deduce",
    "outset","wrong","baptism","knob","villain","blight","zinc","deed","prayer","health",
    "queen","ointment","knock","vinegar","blind","zing","defeat","buoy","oval","wrought",
    "barber","knot","vintage","blink","zion","defect","preach","hearth","queer","olive",
    "know","viola","bliss","zipper","defend","burden","oven","wryly","barely","knuckle",
    "violet","bloat","zircon","defer","price","heaven","quell","omega","kudos","viper",
    "blog","define","pride","heavy","query","kyoto","viral","bloom","degree","prime",
    "hedge","quest","once","lace","virus","blot","delay","print","height","queue",
    "onion","ladle","vision","blow","delete","prism","heir","quibble","onset","lair",
    "vista","bluff","delta","probe","helix","quick","ooze","lake","vital","blunt",
    "deluge","proof","hello","quid","opal","lamb","vivid","blur","demand","prose",
    "helmet","quiet","open","lame","vixen","blush","demise","proud","helper","quill",
    "lamp","vocal","board","demo","prove","herald","quip","optic","lance","vogue",
    "boast","denial","proxy","herb","quirk","oral","land","voice","boat","denote",
    "prune","herd","quit","lane","void","bobcat","dental","psalm","hero","quite",
    "order","lapel","volley","bode","depart","pubic","heron","lapse","volt","body",
    "depend","pudgy","hertz","large","volume","boggy","depict","butterfly","captain","diamond",
    "elephant","fantasy","giraffe","hamster","imagine","journey","kingdom","lemonade","mystery","notebook",
    "october","penguin","rainbow","sunflower","treasure","umbrella","vacation","wonderful","xylophone","yesterday",
    "adventure","beautiful","celebrate","discovery","education","festival","glimmer","happiness","incredible","joyful",
    "knowledge","landscape","magnificent","nightmare","orchestra","passionate","question","remarkable","splendid","triumphant",
    "understand","vocabulary","whispering","yearning","zeppelin","abstract","brilliant","curious","delightful",
    "enormous","fascinating","graceful","harmonious","imaginative","jubilant","kindness","luminous","marvelous","nostalgic",
    "optimistic","peaceful","radiant","serene","tranquil","unique","vibrant","xenial","youthful",
    "zephyr","crystal","dolphin","emerald","falcon","garnet","horizon","ivory","jasper",
    "krypton","lagoon","meteor","nebula","prism","quasar","ruby","sapphire","topaz",
    "uranium","wolfram","yttrium","zircon","amber","coral","jade","onyx",
    "pearl","agate","beryl","citrine","jet","lapis","malachite","obsidian"
];

const WORD_LIST = [...new Set(WORD_LIST_RAW.map(w => w.toLowerCase().trim()))].filter(w => w.length >= 3);
const FRUIT_COLORS = ["fruit-red","fruit-yellow","fruit-purple","fruit-orange","fruit-green","fruit-pink"];

// ===== DOM =====
const $ = id => document.getElementById(id);
const gameArea = $('game-area');
const soilLayer = $('soil-layer');
const monkeyWrapper = $('monkey-wrapper');
const monkeyMouth = $('monkey-mouth');
const flashOverlay = $('flash-overlay');
const focusPill = $('focus-pill');
const capslockIndicator = $('capslock-indicator');
const roundBar = $('round-bar');
const roundBarFill = $('round-bar-fill');

// ===== GAME STATE =====
let state = {
    running: false, paused: false, mode: '15', roundTarget: 15,
    playerName: 'Player', score: 0, stackHeight: 0, wordsTyped: 0,
    wordsMissed: 0, totalCharsTyped: 0, correctChars: 0, mistakes: 0,
    currentStreak: 0, longestStreak: 0, difficultyLevel: 0,
    dropSpeed: 1.8, spawnRate: 2000, gameStartTime: 0,
    pausedTime: 0, totalPausedMs: 0, currentInput: '',
    lockedWord: null, activeWords: [], wordQueue: [],
    warmupCount: 0, dailySeed: null
};

let intervals = { spawn: null, loop: null, stats: null };

// ===== AUDIO ENGINE =====
const Audio = {
    ctx: null, muted: true,
    init() { if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)(); },
    play(type) {
        if (this.muted || !this.ctx) return;
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain); gain.connect(this.ctx.destination);
        const now = this.ctx.currentTime;
        gain.gain.setValueAtTime(0.08, now);

        switch(type) {
            case 'type': osc.frequency.value = 800; gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05); osc.start(now); osc.stop(now + 0.05); break;
            case 'correct': osc.frequency.value = 523; osc.type = 'sine'; gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2); osc.start(now); osc.stop(now + 0.2); break;
            case 'mistake': osc.frequency.value = 150; osc.type = 'sawtooth'; gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15); osc.start(now); osc.stop(now + 0.15); break;
            case 'complete': osc.frequency.value = 660; osc.type = 'sine'; gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4); osc.start(now); osc.stop(now + 0.4); break;
            case 'gameover': osc.frequency.value = 200; osc.type = 'triangle'; gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6); osc.start(now); osc.stop(now + 0.6); break;
        }
    }
};

// ===== UTILITIES =====
function seededRandom(seed) { let x = Math.sin(seed) * 10000; return x - Math.floor(x); }
function getDailySeed() { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
function shuffleWithSeed(arr, seed) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(seededRandom(seed + i) * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
function buildWordQueue() {
    let pool = [...WORD_LIST];
    if (state.dailySeed !== null) pool = shuffleWithSeed(pool, state.dailySeed);
    else pool.sort(() => Math.random() - 0.5);
    const warmup = EASY_WORDS.sort(() => Math.random() - 0.5).slice(0, 3);
    state.warmupCount = warmup.length;
    return [...warmup, ...pool];
}
function getVibeTitle(wpm, accuracy, streak, mode) {
    if (accuracy >= 98 && wpm >= 40) return "Precision Typist";
    if (wpm >= 55) return "Speed Demon";
    if (accuracy >= 92) return "Steady Hands";
    if (streak >= 10) return "Unstoppable Flow";
    if (wpm < 20) return "Thoughtful Writer";
    if (mode === 'endless') return "Endurance Runner";
    return "Late-Night Draft";
}
function getEffectiveWPM() {
    const elapsedMin = (Date.now() - state.gameStartTime - state.totalPausedMs) / 60000;
    if (elapsedMin < 0.1) return 0;
    return Math.round((state.totalCharsTyped / 5) / elapsedMin);
}
function getAccuracy() {
    if (state.totalCharsTyped === 0) return 100;
    return Math.round((state.correctChars / (state.correctChars + state.mistakes)) * 100);
}

// ===== DIFFICULTY =====
function applyDifficulty() {
    state.dropSpeed = Math.min(4.0, 1.8 + state.difficultyLevel * 0.25);
    state.spawnRate = Math.max(900, 2000 - state.difficultyLevel * 120);
    clearInterval(intervals.spawn);
    intervals.spawn = setInterval(spawnWord, state.spawnRate);
}

// ===== GAME LOOP =====
function startGame(mode, isDaily = false) {
    state.mode = mode;
    state.dailySeed = isDaily ? getDailySeed() : null;
    state.roundTarget = mode === '15' ? 15 : mode === '25' ? 25 : Infinity;
    state.playerName = $('player-name').value.trim() || 'Player';
    state.score = 0; state.stackHeight = 0; state.wordsTyped = 0; state.wordsMissed = 0;
    state.totalCharsTyped = 0; state.correctChars = 0; state.mistakes = 0;
    state.currentStreak = 0; state.longestStreak = 0; state.difficultyLevel = 0;
    state.dropSpeed = 1.8; state.spawnRate = 2000;
    state.gameStartTime = Date.now(); state.totalPausedMs = 0;
    state.currentInput = ''; state.lockedWord = null;
    state.activeWords = []; state.wordQueue = buildWordQueue();
    state.running = true; state.paused = false;

    $('score').textContent = '0'; $('accuracy').textContent = '100%'; $('streak').textContent = '0';
    updateRoundProgress();
    $('round-bar').classList.toggle('hidden', mode === 'endless');
    updateStack();
    document.querySelectorAll('.word, .fallen-box').forEach(el => el.remove());
    $('start-screen').classList.add('hidden'); $('end-screen').classList.add('hidden');
    $('pause-screen').classList.add('hidden'); $('ui-bar').classList.remove('hidden');

    intervals.spawn = setInterval(spawnWord, state.spawnRate);
    intervals.loop = setInterval(update, 30);
    intervals.stats = setInterval(updateStats, 500);
    setTimeout(() => window.focus(), 100);
}

function spawnWord() {
    if (!state.running || state.paused) return;
    let text;
    if (state.wordsTyped < state.warmupCount && state.wordQueue.length > 0) {
        text = state.wordQueue.shift();
    } else {
        let attempts = 0;
        do {
            text = state.wordQueue.length > 0 ? state.wordQueue.shift() : WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
            attempts++;
        } while (state.activeWords.some(w => w.text === text) && attempts < 10);
    }
    const color = FRUIT_COLORS[Math.floor(Math.random() * FRUIT_COLORS.length)];
    const lane = Math.floor(Math.random() * 3);
    const laneWidth = (gameArea.clientWidth - 60) / 3;
    if (state.activeWords.some(w => w.lane === lane && w.y < 100)) return;

    const el = document.createElement('div');
    el.className = `word ${color}`;
    el.style.left = (30 + lane * laneWidth + laneWidth / 2 - (text.length * 13) / 2) + 'px';
    el.style.top = '-50px';
    gameArea.appendChild(el);

    state.activeWords.push({ text, el, y: -50, lane, color });
    
    // FIX: Render text immediately so it doesn't wait for a keypress
    updateWordHighlights(); 
}

function update() {
    if (!state.running || state.paused) return;
    const areaHeight = gameArea.clientHeight;
    const currentStackPx = (state.stackHeight / 100) * areaHeight;

    for (let i = state.activeWords.length - 1; i >= 0; i--) {
        const word = state.activeWords[i];
        word.y += state.dropSpeed;
        word.el.style.top = word.y + 'px';

        if (word.y + 40 >= areaHeight - currentStackPx) {
            state.stackHeight = Math.min(50, state.stackHeight + 4);
            word.el.remove(); state.activeWords.splice(i, 1);
            state.wordsMissed++; state.currentStreak = 0;
            $('streak').textContent = state.currentStreak;
            addFallenBox(word.color); updateStack();
            setMonkeyMood('happy'); Audio.play('mistake');
            if (state.stackHeight >= 50) endGame(false);
        }
    }
}

function addFallenBox(colorClass) {
    const box = document.createElement('div');
    box.className = `fallen-box ${colorClass}`;
    box.style.left = (Math.random() * 80 + 10) + '%';
    soilLayer.appendChild(box);
}

function updateStack() {
    const px = (state.stackHeight / 100) * gameArea.clientHeight;
    soilLayer.style.height = px + 'px';
    monkeyWrapper.style.bottom = px + 'px';
}

function updateStats() {
    if (!state.running || state.paused) return;
    $('accuracy').textContent = getAccuracy() + '%';
}

function updateRoundProgress() {
    if (state.mode === 'endless') return;
    const pct = Math.min(100, (state.wordsTyped / state.roundTarget) * 100);
    roundBarFill.style.width = pct + '%';
    $('round-progress').textContent = `${state.wordsTyped}/${state.roundTarget}`;
}

function setMonkeyMood(mood) {
    monkeyMouth.classList.remove('happy', 'sad');
    if (mood) monkeyMouth.classList.add(mood);
    setTimeout(() => monkeyMouth.classList.remove('happy', 'sad'), 800);
}

// ===== INPUT =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); if (state.running) togglePause(); return; }
    if (e.key === 'Tab' && state.running && !state.paused) { e.preventDefault(); return; }
    if (!state.running || state.paused) return;

    if (e.getModifierState && e.getModifierState('CapsLock')) capslockIndicator.classList.remove('hidden');
    else capslockIndicator.classList.add('hidden');

    if (e.key === 'Backspace') {
        state.currentInput = state.currentInput.slice(0, -1);
        if (state.currentInput.length === 0) state.lockedWord = null;
        updateWordHighlights(); return;
    }

    if (e.key.length === 1 && e.key.match(/[a-z]/i)) {
        const nextChar = e.key.toLowerCase();
        const nextInput = state.currentInput + nextChar;

        if (!state.lockedWord) state.lockedWord = state.activeWords.find(w => w.text.startsWith(nextChar));

        if (state.lockedWord && state.lockedWord.text.startsWith(nextInput)) {
            state.currentInput = nextInput;
            state.totalCharsTyped++; state.correctChars++;
            Audio.play('type');

            if (state.currentInput === state.lockedWord.text) {
                state.score += state.lockedWord.text.length * 10;
                $('score').textContent = state.score;
                state.wordsTyped++; state.currentStreak++;
                if (state.currentStreak > state.longestStreak) state.longestStreak = state.currentStreak;
                $('streak').textContent = state.currentStreak;
                if (state.wordsTyped % 5 === 0) { state.difficultyLevel++; applyDifficulty(); }

                state.lockedWord.el.remove();
                state.activeWords = state.activeWords.filter(w => w !== state.lockedWord);
                state.currentInput = ''; state.lockedWord = null;
                setMonkeyMood('sad'); Audio.play('correct');
                updateRoundProgress();

                if (state.wordsTyped >= state.roundTarget && state.mode !== 'endless') endGame(true);
            }
        } else {
            state.mistakes++; state.totalCharsTyped++;
            if (state.lockedWord) {
                state.lockedWord.el.classList.add('error');
                setTimeout(() => state.lockedWord.el.classList.remove('error'), 400);
            }
            state.currentInput = ''; state.lockedWord = null;
            state.currentStreak = 0; $('streak').textContent = 0;
            flashOverlay.classList.add('active');
            setTimeout(() => flashOverlay.classList.remove('active'), 150);
            Audio.play('mistake');
        }
        updateWordHighlights();
    }
});

function updateWordHighlights() {
    for (const word of state.activeWords) {
        word.el.classList.remove('matching', 'error');
        let html = '';
        for (let i = 0; i < word.text.length; i++) {
            if (word === state.lockedWord && i < state.currentInput.length) {
                html += `<span class="char-typed">${word.text[i]}</span>`;
            } else if (word === state.lockedWord && i === state.currentInput.length) {
                html += `<span class="char-current">${word.text[i]}</span>`;
            } else {
                html += `<span class="char-upcoming">${word.text[i]}</span>`;
            }
        }
        word.el.innerHTML = html;
        if (state.currentInput.length > 0 && word === state.lockedWord) {
            word.el.classList.add('matching');
        }
    }
}

// ===== FOCUS & PAUSE =====
document.addEventListener('focusout', () => { if (state.running && !state.paused) focusPill.classList.remove('hidden'); });
document.addEventListener('click', () => { focusPill.classList.add('hidden'); window.focus(); });
focusPill.addEventListener('click', () => { focusPill.classList.add('hidden'); window.focus(); });

function togglePause() {
    if (!state.running) return;
    state.paused = !state.paused;
    if (state.paused) { state.pausedTime = Date.now(); $('pause-screen').classList.remove('hidden'); }
    else { state.totalPausedMs += Date.now() - state.pausedTime; $('pause-screen').classList.add('hidden'); }
}
$('pause-btn').addEventListener('click', togglePause);
$('resume-btn').addEventListener('click', togglePause);
$('restart-from-pause').addEventListener('click', () => {
    $('pause-screen').classList.add('hidden');
    clearInterval(intervals.spawn); clearInterval(intervals.loop); clearInterval(intervals.stats);
    startGame(state.mode, state.dailySeed !== null);
});

// ===== END GAME =====
function endGame(won) {
    state.running = false;
    clearInterval(intervals.spawn); clearInterval(intervals.loop); clearInterval(intervals.stats);
    Audio.play(won ? 'complete' : 'gameover');

    const wpm = getEffectiveWPM(); const acc = getAccuracy();
    const vibe = getVibeTitle(wpm, acc, state.longestStreak, state.mode);

    $('end-title').textContent = won ? 'Round Complete!' : 'Game Over!';
    $('vibe-title').textContent = vibe;
    $('end-score').textContent = state.score; $('end-accuracy').textContent = acc + '%';
    $('end-wpm').textContent = wpm; $('end-streak').textContent = state.longestStreak;
    $('end-mistakes').textContent = state.mistakes;

    saveAndShowLeaderboard();
    $('end-screen').classList.remove('hidden'); $('ui-bar').classList.add('hidden');
}

function saveAndShowLeaderboard() {
    const wpm = getEffectiveWPM();
    let lb = JSON.parse(localStorage.getItem('jwc_leaderboard') || '[]');
    lb.push({ name: state.playerName, score: state.score, wpm, mode: state.mode });
    lb.sort((a, b) => b.score - a.score); lb = lb.slice(0, 3);
    localStorage.setItem('jwc_leaderboard', JSON.stringify(lb));
    $('leaderboard-list').innerHTML = lb.map((p, i) => `
        <div class="lb-row"><span>${i + 1}. ${p.name}</span><span>${p.score} pts (${p.wpm} WPM)</span></div>
    `).join('');
}

// ===== SHARE LINK =====
$('share-btn').addEventListener('click', () => {
    const wpm = getEffectiveWPM(); const acc = getAccuracy();
    const shareUrl = `${window.location.origin}${window.location.pathname}#s=${state.score}&w=${wpm}&a=${acc}&st=${state.longestStreak}&n=${encodeURIComponent(state.playerName)}`;
    
    navigator.clipboard.writeText(shareUrl).then(() => {
        $('copy-confirm').classList.remove('hidden');
        setTimeout(() => $('copy-confirm').classList.add('hidden'), 2000);
    });
});

function checkSharedResult() {
    const hash = window.location.hash.substring(1);
    if (hash.startsWith('s=')) {
        const params = new URLSearchParams(hash);
        $('shared-name').textContent = decodeURIComponent(params.get('n') || 'A Friend');
        $('shared-score').textContent = params.get('s');
        $('shared-wpm').textContent = params.get('w');
        $('shared-acc').textContent = params.get('a') + '%';
        $('shared-streak').textContent = params.get('st');
        $('shared-modal').classList.remove('hidden');
    }
}

$('play-shared-btn').addEventListener('click', () => {
    history.replaceState(null, null, ' ');
    $('shared-modal').classList.add('hidden');
    $('start-screen').classList.remove('hidden');
});

// ===== START & PREFERENCES =====
let selectedMode = '15';
document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected'); selectedMode = btn.dataset.mode;
    });
});
document.querySelector('.mode-btn[data-mode="15"]').classList.add('selected');

$('start-btn').addEventListener('click', () => { Audio.init(); startGame(selectedMode, false); });
$('daily-btn').addEventListener('click', () => { Audio.init(); startGame('25', true); });
$('play-again-btn').addEventListener('click', () => {
    $('end-screen').classList.add('hidden'); $('start-screen').classList.remove('hidden');
    $('ui-bar').classList.add('hidden');
    document.querySelectorAll('.word, .fallen-box').forEach(el => el.remove());
    soilLayer.style.height = '0'; monkeyWrapper.style.bottom = '0';
});

function loadPreferences() {
    const comfort = localStorage.getItem('jwc_comfort') === 'true';
    const muted = localStorage.getItem('jwc_muted') !== 'false';
    $('comfort-toggle').checked = comfort; $('mute-toggle').checked = muted;
    $('comfort-btn').classList.toggle('active', comfort);
    $('mute-btn').textContent = muted ? '🔇' : '🔊';
    $('mute-btn').classList.toggle('active', !muted);
    Audio.muted = muted;
    if (comfort) document.body.classList.add('comfort-mode');
}
function savePreferences() {
    localStorage.setItem('jwc_comfort', $('comfort-toggle').checked);
    localStorage.setItem('jwc_muted', $('mute-toggle').checked);
}

$('comfort-toggle').addEventListener('change', (e) => {
    document.body.classList.toggle('comfort-mode', e.target.checked);
    $('comfort-btn').classList.toggle('active', e.target.checked); savePreferences();
});
$('mute-toggle').addEventListener('change', (e) => {
    Audio.muted = e.target.checked; $('mute-btn').textContent = e.target.checked ? '🔇' : '🔊';
    $('mute-btn').classList.toggle('active', !e.target.checked); savePreferences();
});
$('comfort-btn').addEventListener('click', () => { $('comfort-toggle').checked = !$('comfort-toggle').checked; $('comfort-toggle').dispatchEvent(new Event('change')); });
$('mute-btn').addEventListener('click', () => { $('mute-toggle').checked = !$('mute-toggle').checked; $('mute-toggle').dispatchEvent(new Event('change')); });

// ===== INIT =====
loadPreferences();
checkSharedResult();