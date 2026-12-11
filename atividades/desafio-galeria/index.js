const imagens = ["IMAGENS AQUI"];

const mainDiv = document.getElementById("mainDiv");
const divFoco = document.getElementById("divFoco");
const imgFoco = document.getElementById("imgFoco");
let selecionado = "";

for (const i of imagens) {
    const img = document.createElement("img");
    img.setAttribute("class", "image")
    img.src = i;
    img.style = "filter: grayscale()";
    img.addEventListener("mouseout", () => funcaoDesHover(img));
    img.addEventListener("mouseover", () => funcaoHover(img));
    img.addEventListener("mousedown", () => funcaoClick(img));
    mainDiv.appendChild(img);
}

function funcaoHover(img) {
    console.log("Hover: " + img.src);
    img.style = "filter: none()";
}

function funcaoDesHover(img) {
    console.log("Deshover " + img.src);
    if (img !== selecionado) {
        img.style = "filter: grayscale()";
    }
}

function funcaoClick(img) {
    console.log("Click: " + img.src);
    selecionado.style = "filter: grayscale()";
    selecionado = img;
    imgFoco.src = img.src;
}
