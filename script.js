const diceDisplay = document.getElementById("diceDisplay");
const diceDisplay2 = document.getElementById("diceDisplay2");
const diceDisplay3 = document.getElementById("diceDisplay3");
const rollButton = document.getElementById("rollButton");
const historyList = document.getElementById("historyList");
const noHistoryMessage = document.getElementById("noHistoryMessage");

const dotPositions = {
  1: [{ cx: 50, cy: 50, color: "#ff7b7bff" }],
  2: [
    { cx: 25, cy: 25, color: "#ffc261ff" },
    { cx: 75, cy: 75, color: "#ffc261ff" },
  ],
  3: [
    { cx: 25, cy: 25, color: "#847bffff" },
    { cx: 50, cy: 50, color: "#847bffff" },
    { cx: 75, cy: 75, color: "#847bffff" },
  ],
  4: [
    { cx: 25, cy: 25, color: "#bdff6dff" },
    { cx: 25, cy: 75, color: "#bdff6dff" },
    { cx: 75, cy: 25, color: "#bdff6dff" },
    { cx: 75, cy: 75, color: "#bdff6dff" },
  ],
  5: [
    { cx: 25, cy: 25, color: "#ff92e0ff" },
    { cx: 25, cy: 75, color: "#ff92e0ff" },
    { cx: 75, cy: 25, color: "#ff92e0ff" },
    { cx: 75, cy: 75, color: "#ff92e0ff" },
    { cx: 50, cy: 50, color: "#ff92e0ff" },
  ],
  6: [
    { cx: 25, cy: 25, color: "#000000ff" },
    { cx: 25, cy: 75, color: "#000000ff" },
    { cx: 75, cy: 25, color: "#000000ff" },
    { cx: 75, cy: 75, color: "#000000ff" },
    { cx: 25, cy: 50, color: "#000000ff" },
    { cx: 75, cy: 50, color: "#000000ff" },
  ],
};

function createDiceSVG(value) {
  const dots = dotPositions[value] || dotPositions[1];
  const circles = dots
    .map(
      (d) =>
        `<circle cx="${d.cx}" cy="${d.cy}" r="10" fill="${d.color}" ></circle>`
    )
    .join("");

  return `
    <svg viewbox="0 0 100 100">
    <rect width="100" height="100" rx="15" ry="15" fill="#333"></rect>
    ${circles}
    </svg>
    `;
}

function addRollToHistory(result,result2,result3) {
  if (noHistoryMessage) noHistoryMessage.remove();
  const item = document.createElement("div");
  item.className =
    "flex items-center justify-between py-2 border-b border-gray-200 text-gray-700";
  const now = new Date();
  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  item.innerHTML = `<span class="font-medium">Roll: ${result},${result2},${result3}</span><span class="text-gray-500 text-sm">${time}</span>`;
  historyList.prepend(item);
  if (historyList.children > 10) historyList.lastChild.remove();
}

function rollDice() {
  rollButton.disabled = true;
  diceDisplay.classList.add("animate-shake");
  diceDisplay2.classList.add("animate-shake");
  diceDisplay3.classList.add("animate-shake");
  
  let count = 0;

  const interval = setInterval(() => {
    const temp = Math.floor(Math.random() * 6) + 1;
    diceDisplay.innerHTML = createDiceSVG(temp);
    diceDisplay2.innerHTML = createDiceSVG(temp);
    diceDisplay3.innerHTML = createDiceSVG(temp);
    if (++count >= 10) {
      clearInterval(interval);
      const final = Math.floor(Math.random() * 6) + 1;
      const final2 = Math.floor(Math.random() * 6) + 1;
      const final3 = Math.floor(Math.random() * 6) + 1;
      diceDisplay.innerHTML = createDiceSVG(final);
      diceDisplay2.innerHTML = createDiceSVG(final2);
      diceDisplay3.innerHTML = createDiceSVG(final3);
      diceDisplay.classList.remove("animate-shake");
      diceDisplay2.classList.remove("animate-shake");
      diceDisplay3.classList.remove("animate-shake");
      rollButton.disabled = false;
      addRollToHistory(final,final2,final3);
    }
  }, 100);
}

rollButton.addEventListener("click", rollDice);
diceDisplay.innerHTML = createDiceSVG(1);
diceDisplay2.innerHTML = createDiceSVG(1);
diceDisplay3.innerHTML = createDiceSVG(1);
