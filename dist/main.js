// Initialize the game state
const prepare = {};
prepare.card = [];
prepare.progress = 0;
const images = [
    "./src/assets/1.jpeg",
    "./src/assets/1.jpeg",
    "./src/assets/2.jpeg",
    "./src/assets/2.jpeg",
    "./src/assets/3.jpeg",
    "./src/assets/3.jpeg",
    "./src/assets/4.jpeg",
    "./src/assets/4.jpeg",
    "./src/assets/5.jpeg",
    "./src/assets/5.jpeg",
];
const backImage = "./src/assets/back.png";
// Shuffle array function
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}
// Initialize game setup
function initializeGame() {
    const shuffledImages = shuffleArray(images);
    prepare.card = shuffledImages.map((src, index) => ({
        id: index,
        src,
        flip: false,
        clickable: true,
    }));
    prepare.progress = 0;
    updateProgress();
}
// DOM Elements
const cardContainer = document.getElementById("cards");
const span = document.getElementById("moves");
// const progressBar = document.getElementById("progressBar") as HTMLDivElement;
// Update score
function updateProgress() {
    var _a;
    const progressValue = (_a = prepare.progress) !== null && _a !== void 0 ? _a : 0;
    span.textContent = progressValue.toString();
    const progressBar = document.getElementById("progressBar");
    progressBar.style.width = `${progressValue}%`;
}
// Handle card click
const handleCardClick = (card, index) => {
    if (!card.clickable || card.flip)
        return;
    card.flip = true;
    prepare.card[index] = card;
    if (!prepare.SelectedCard_1) {
        prepare.SelectedCard_1 = card;
        prepare.SelectedIndex_1 = index;
    }
    else {
        prepare.SelectedCard_2 = card;
        prepare.SelectedIndex_2 = index;
        const firstCard = prepare.SelectedCard_1;
        const secondCard = prepare.SelectedCard_2;
        // if (firstCard.src === secondCard.src) {
        //   console.log("✅ Match!");
        //   prepare.progress! += 20;
        //   updateProgress();
        // } else {
        //   console.log("❌ Not match");
        //   setTimeout(() => {
        //     firstCard.flip = false;
        //     secondCard.flip = false;
        //     prepare.card![prepare.SelectedIndex_1!] = firstCard;
        //     prepare.card![prepare.SelectedIndex_2!] = secondCard;
        //     renderCards();
        //   }, 1000);
        // }
        if (firstCard.src === secondCard.src) {
            console.log("✅ Match!");
            prepare.progress += 20;
            updateProgress();
            // ✅ Success toast
            Toastify({
                text: "🎉 Nice! You found a match!",
                duration: 2000,
                gravity: "top", // 'top' or 'bottom'
                position: "right", // 'left', 'center', or 'right'
                backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)",
                stopOnFocus: true,
            }).showToast();
            // Optional: You can check if the game is completed here
            if (prepare.progress === 100) {
                Toastify({
                    text: "🏆 Congratulations! You won the game!",
                    duration: 4000,
                    gravity: "top",
                    position: "center",
                    backgroundColor: "linear-gradient(to right, #4facfe, #00f2fe)",
                    stopOnFocus: true,
                }).showToast();
            }
        }
        else {
            console.log("❌ Not match");
            // ❌ Error toast
            Toastify({
                text: "❌ Not a match, try again!",
                duration: 2000,
                gravity: "top",
                position: "right",
                backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
                stopOnFocus: true,
            }).showToast();
            setTimeout(() => {
                firstCard.flip = false;
                secondCard.flip = false;
                prepare.card[prepare.SelectedIndex_1] = firstCard;
                prepare.card[prepare.SelectedIndex_2] = secondCard;
                renderCards();
            }, 1000);
        }
        // Reset selected cards
        prepare.SelectedCard_1 = undefined;
        prepare.SelectedCard_2 = undefined;
        prepare.SelectedIndex_1 = undefined;
        prepare.SelectedIndex_2 = undefined;
    }
    renderCards();
};
// Render all cards on screen
function renderCards() {
    var _a;
    cardContainer.innerHTML = "";
    (_a = prepare.card) === null || _a === void 0 ? void 0 : _a.forEach((card, index) => {
        const div = document.createElement("div");
        div.className = `
      relative w-full h-40 md:h-64 cursor-pointer transform transition-transform duration-300 
      hover:scale-105 rounded-sm overflow-hidden shadow-lg bg-gray-700/30 backdrop-blur-sm
    `;
        div.addEventListener("click", () => handleCardClick(card, index));
        const img = document.createElement("img");
        img.src = card.flip ? card.src : backImage;
        img.className = `
      w-full h-full object-cover rounded-xl 
      transition-all duration-500 ease-in-out 
      ${card.flip ? "rotate-y-180" : ""}
    `;
        div.append(img);
        cardContainer.append(div);
    });
}
// Start game
initializeGame();
renderCards();
document.getElementById("restart").addEventListener("click", () => {
    initializeGame();
    renderCards();
});
export {};
