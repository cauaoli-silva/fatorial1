function fatorial(n) {
    if (n === 0 || n === 1) {
      return 1;
    }
    return n * fatorial(n - 1);
  }
  
  let numero = parseInt(prompt('Digite seu número:'));
  let resultado = fatorial(numero);
  document.write('O fatorial de ' + numero + ' é ' + resultado);