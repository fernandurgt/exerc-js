let numero1, numero2;

numero1 = prompt("Digite o primeiro número:");
numero2 = prompt("Digite o segundo número:");


if (numero1 > numero2) {
    alert("O primeiro número é maior que o segundo.");
} else if (numero2 > numero1) {
    alert("O segundo número é maior que o primeiro.");
} else if (numero1 === numero2) {
    alert("Ambos os números são iguais.");
} else {
    alert("Entrada inválida. Por favor, digite apenas números.");
}

