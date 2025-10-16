//ex1 
//pergunte ao usuario qual e o dia da semana. se a resposta for sabado ou domingo, mostre 'bom fim de semana', caso contraio mostre 'boa semana''
//pergunta o dia da semana
let dia = prompt('qual e o dia da semana?');

//verifica se e sabado ou domingo
if (dia === 'sabado'|| dia === 'sabado'
|| dia === 'domingo'){
alert('bom fim de semana');
}else{
    alert('boa semana')
}


//ex2
//verifique se um numero digitado pelo usuario e positivo ou negativo. Mostre um alerta informando
let numero = prompt('digite um numero');

if (numero > 0) {
    alert('o numero e positivo');
} else if (numero < 0) {
    alert('o numero e negativo');
} else {
    alert('o numero e zero');
}

//ex3
//crie um sistema de pontuacao para um jogo. se a pontuacao for maior ou igual a 100, mostre'parabens, vc venceu'. caso contrario, mostre'tente novamente''
let pontuacao = Number(prompt('digite sua pontuacao'));

if (pontuacao >= 100) {
    alert('parabens, vc venceu');
} else {
    alert('tente novamente');
}

//ex4
//crie uma mensagem que informa o usuario sobre o saldo da conta, usando uma template string para incluir o valor de saldo
let saldo = Number(prompt("digite o valor do seu saldo:"));
alert("seu saldo atual é de R$ ${saldo}");

//ex5
//Peca ao usuario para inserir seu nome usando prompt. Em seguida, mostre um alerta de boas vindas usando esse nome
let nome = prompt("digite seu nome:");
alert("seja bem vindo, ${nome}!");