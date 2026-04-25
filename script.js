function processarDados() {
    let nome = document.getElementById('nome').value;
    let n1 = Number(document.getElementById('nota1').value);
    let n2 = Number(document.getElementById('nota2').value);

    let media = (n1 + n2) / 2;

    let divResultado = document.getElementById('resultado');
    divResultado.innerHTML = "Olá " + nome + ", sua média é " + media;

    console.log("Cálculo realizado com sucesso");

    if (media < 7) {
        divResultado.style.color = "red";
    } else {
        divResultado.style.color = "white";
    }
}