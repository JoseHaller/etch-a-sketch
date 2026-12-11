function data(numero){
    while (numero === null || numero < 0 || numero > 100){
        alert("Numero mayor a 0 y menor a 100")
        numero = Number(prompt("Enter a number:"));
    }
    return numero
}

const container = document.querySelector("#container");
const button = document.querySelector("#grid-size-btn");
function createGrid(size) {
    container.textContent = ""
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
button.addEventListener("click", () => {
    const numero = Number(prompt("Enter a number:"));
    const validSize = data(numero);
    createGrid(validSize);
});


createGrid(16)