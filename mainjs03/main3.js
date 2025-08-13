// main3.js
let nomeFuncionario;
let vendaFuncionario;
let comissaoFuncionario;


nomeFuncionario = prompt("Digite o nome do funcionário:");

vendaFuncionario = prompt("Digite o valor da venda do funcionário:");

comissaoFuncionario = (vendaFuncionario * 10) / 100;

alert(`O funcionário ${nomeFuncionario} receberá uma comissão de R$ ${comissaoFuncionario}.`);
    

