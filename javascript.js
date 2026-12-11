const container = document.querySelector("#container");
function createGrid(size) {
    const squareSize = 100 / size;

    for (let i = 0; i < size * size; i++) {
        const divSquare = document.createElement("div");
        divSquare.classList.add("square");
        divSquare.style.width = `${squareSize}%`;
        divSquare.style.height = `${squareSize}%`;
        container.appendChild(divSquare);
        divSquare.addEventListener("mouseenter", () => {
        divSquare.style.backgroundColor = "black";
        });

    }

}

createGrid(16)