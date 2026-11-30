const container = document.querySelector("#container");

for (let i = 0; i < 256; i++) {
    const square = document.createElement("div");
    square.classList.add("square");

    container.appendChild(square);
}

const allSquares = document.querySelectorAll(".square");

allSquares.forEach(function(square) {
    square.addEventListener("mouseover", function(){
        square.style.backgroundColor = "red";
    })
});

const resize = document.querySelector("#resizeButton");
resize.addEventListener("click", function() {
    const numOfSquares = prompt("How many squares per side?");
    const gridSize = Number(numOfSquares);

    if (gridSize > 100) {
        alert("Please enter a number between 1 and 100");
    }
    else if (gridSize <= 0 || isNaN(gridSize)) {
        alert("Incorrect input");
    }
    else {
        container.innerHTML = "";
        const squareWidth = 960 / gridSize;

        for (let i = 0; i < (gridSize * gridSize); i++) {
            const square = document.createElement("div");
            square.classList.add("square");
            square.style.width = `${squareWidth}px`;
            square.style.height = `${squareWidth}px`;

            container.appendChild(square);

            square.addEventListener("mouseover", function(){
                square.style.backgroundColor = "green";
            });
        }
    }
});