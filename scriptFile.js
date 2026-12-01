const container = document.querySelector("#container");
const gridSize = 16;

 const squareWidth = 960 / gridSize;

        for (let i = 0; i < (gridSize * gridSize); i++) {
            const square = document.createElement("div");
            square.classList.add("square");
            
            square.style.width = `${squareWidth}px`;
            square.style.height = `${squareWidth}px`;

            container.appendChild(square);
        }

const allSquares = document.querySelectorAll(".square");

allSquares.forEach(function(square) {
    square.addEventListener("mouseover", function(){
        const randomRed = Math.floor(Math.random() * 256);
        const randomGreen = Math.floor(Math.random() * 256);
        const randomBlue = Math.floor(Math.random() * 256);

        square.style.backgroundColor = `rgb(${randomRed}, ${randomGreen}, ${randomBlue})`;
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
                const randomRed = Math.floor(Math.random() * 256);
                const randomGreen = Math.floor(Math.random() * 256);
                const randomBlue = Math.floor(Math.random() * 256);
        
                square.style.backgroundColor = `rgb(${randomRed}, ${randomGreen}, ${randomBlue})`;
            });
        }
    }
});