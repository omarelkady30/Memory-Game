    let batCards = [];
    function bat(card) {
        if (batCards.includes(card)) return;
        card.src = "bat.png";
        batCards.push(card);
        if (batCards.length === 2) {
            setTimeout(() => {
                batCards = [];
            }, 2000);
        } else {
            setTimeout(() => {
                if (batCards.length === 1) {
                    batCards[0].src = "hiddencard.png";
                    batCards = [];
                }
            }, 2000);
        }
    }

    let candleCards = [];
    function candle(card) {
        if (candleCards.includes(card)) return;
        card.src = "candle.png";
        candleCards.push(card);
        if (candleCards.length === 2) {
            setTimeout(() => {
                candleCards = [];
            }, 2000);
        } else {
            setTimeout(() => {
                if (candleCards.length === 1) {
                    candleCards[0].src = "hiddencard.png";
                    candleCards = [];
                }
            }, 2000);
        }
    }

    let candyCards = [];
    function candy(card) {
        if (candyCards.includes(card)) return;
        card.src = "candy.png";
        candyCards.push(card);
        if (candyCards.length === 2) {
            setTimeout(() => {
                candyCards = [];
            }, 2000);
        } else {
            setTimeout(() => {
                if (candyCards.length === 1) {
                    candyCards[0].src = "hiddencard.png";
                    candyCards = [];
                }
            }, 2000);
        }
    }

    let cauldronCards = [];
    function cauldron(card) {
        if (cauldronCards.includes(card)) return;
        card.src = "cauldron.png";
        cauldronCards.push(card);
        if (cauldronCards.length === 2) {
            setTimeout(() => {
                cauldronCards = [];
            }, 2000);
        } else {
            setTimeout(() => {
                if (cauldronCards.length === 1) {
                    cauldronCards[0].src = "hiddencard.png";
                    cauldronCards = [];
                }
            }, 2000);
        }
    }

    let devilCards = [];
    function devil(card) {
        if (devilCards.includes(card)) return;
        card.src = "devil.png";
        devilCards.push(card);
        if (devilCards.length === 2) {
            setTimeout(() => {
                devilCards = [];
            }, 2000);
        } else {
            setTimeout(() => {
                if (devilCards.length === 1) {
                    devilCards[0].src = "hiddencard.png";
                    devilCards = [];
                }
            }, 2000);
        }
    }

    let ghostCards = [];
    function ghost(card) {
        if (ghostCards.includes(card)) return;
        card.src = "ghost.png";
        ghostCards.push(card);
        if (ghostCards.length === 2) {
            setTimeout(() => {
                ghostCards = [];
            }, 2000);
        } else {
            setTimeout(() => {
                if (ghostCards.length === 1) {
                    ghostCards[0].src = "hiddencard.png";
                    ghostCards = [];
                }
            }, 2000);
        }
    }

    let pumpkinCards = [];
    function pumpkin(card) {
        if (pumpkinCards.includes(card)) return;
        card.src = "pumpkin.png";
        pumpkinCards.push(card);
        if (pumpkinCards.length === 2) {
            setTimeout(() => {
                pumpkinCards = [];
            }, 2000);
        } else {
            setTimeout(() => {
                if (pumpkinCards.length === 1) {
                    pumpkinCards[0].src = "hiddencard.png";
                    pumpkinCards = [];
                }
            }, 2000);
        }
    }

    let zombieCards = [];
    function zombie(card) {
        if (zombieCards.includes(card)) return;
        card.src = "zombie.png";
        zombieCards.push(card);
        if (zombieCards.length === 2) {
            setTimeout(() => {
                zombieCards = [];
            }, 2000);
        } else {
            setTimeout(() => {
                if (zombieCards.length === 1) {
                    zombieCards[0].src = "hiddencard.png";
                    zombieCards = [];
                }
            }, 2000);
        }
        
    }