const listeners = {};

const SUITS = ["hearts", "diamonds", "spades", "clubs"];
const RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];

function getRandomCard(exclude = []) {
    let card;
    do {
        card = [RANKS[Math.floor(Math.random() * 13)], SUITS[Math.floor(Math.random() * 4)]];
    } while (exclude.some(([r, s]) => r === card[0] && s === card[1]));
    return card;
}

let mockGameState = {
    stage: "preflop",
    communityCards: [],
    pot: 0,
    lastAction: null,
    players: [],
    currentTurn: "You",
    usedCards: [],
};

// Initialize players
function initGame(username) {
    const used = [];

    const makePlayer = (name) => ({
        name,
        chips: 1000,
        cards: [getRandomCard(used), getRandomCard(used)],
    });

    const you = makePlayer(username);
    const bots = ["Alice", "Bob", "Charlie"].map(makePlayer);

    mockGameState = {
        stage: "preflop",
        communityCards: [],
        pot: 0,
        lastAction: null,
        players: [you, ...bots],
        currentTurn: username,
        usedCards: [...you.cards, ...bots.flatMap(p => p.cards)],
    };
}

function advanceStage() {
    const { usedCards, communityCards } = mockGameState;
    if (mockGameState.stage === "preflop") {
        const flop = [getRandomCard(usedCards), getRandomCard(usedCards), getRandomCard(usedCards)];
        mockGameState.communityCards = flop;
        mockGameState.usedCards.push(...flop);
        mockGameState.stage = "flop";
    } else if (mockGameState.stage === "flop") {
        const turn = getRandomCard(usedCards);
        mockGameState.communityCards.push(turn);
        mockGameState.usedCards.push(turn);
        mockGameState.stage = "turn";
    } else if (mockGameState.stage === "turn") {
        const river = getRandomCard(usedCards);
        mockGameState.communityCards.push(river);
        mockGameState.usedCards.push(river);
        mockGameState.stage = "river";
    } else {
        mockGameState.stage = "showdown";
    }
}

function sendGameUpdate() {
    listeners["game_update"]?.({
        players: mockGameState.players,
        communityCards: mockGameState.communityCards,
        pot: mockGameState.pot,
        lastAction: mockGameState.lastAction,
        stage: mockGameState.stage,
        currentTurn: mockGameState.currentTurn,
    });
}

function simulateBotAction() {
    const bots = mockGameState.players.filter(p => p.name !== "You");
    const bot = bots[Math.floor(Math.random() * bots.length)];
    const actions = ["call", "fold", "raise"];
    const action = actions[Math.floor(Math.random() * actions.length)];
    const amount = action === "raise" ? 50 + Math.floor(Math.random() * 100) : null;

    mockGameState.lastAction =
        action === "raise"
            ? `${bot.name} raised to $${amount}`
            : `${bot.name} chose to ${action}`;
    if (action === "raise") {
        mockGameState.pot += amount;
        bot.chips -= amount;
    } else if (action === "call") {
        mockGameState.pot += 50;
        bot.chips -= 50;
    }

    sendGameUpdate();

    // Advance stage after bots act
    setTimeout(() => {
        advanceStage();
        mockGameState.lastAction = null;
        sendGameUpdate();

        // Loop or reset
        if (mockGameState.stage === "showdown") {
            setTimeout(() => {
                initGame("You");
                sendGameUpdate();
            }, 3000);
        }
    }, 1500);
}

export const mockSocket = {
    on(event, callback) {
        listeners[event] = callback;
    },

    off(event) {
        delete listeners[event];
    },

    emit(event, data) {
        console.log(`[MOCK SOCKET] emit("${event}")`, data);

        if (event === "join") {
            initGame(data.username);
            setTimeout(() => {
                sendGameUpdate();
            }, 500);
        }

        if (event === "player_action") {
            mockGameState.lastAction = `${data.username} ${data.action}${data.amount ? ` $${data.amount}` : ""
                }`;

            if (data.action === "raise") {
                mockGameState.pot += data.amount;
            } else if (data.action === "call") {
                mockGameState.pot += 50;
            }

            sendGameUpdate();

            setTimeout(() => simulateBotAction(), 1500);
        }
    },
};
