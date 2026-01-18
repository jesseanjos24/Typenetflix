document.querySelectorAll('.catalogo-controle').forEach(controle => {
  const btnAnterior = controle.querySelector('.btn-anterior');
  const btnProximo = controle.querySelector('.btn-proximo');
  const capas = controle.querySelector('.catalogo-capas');

  btnAnterior.addEventListener('click', () => {
    capas.scrollBy({
      left: -300,
      behavior: 'smooth'
    });
  });

  btnProximo.addEventListener('click', () => {
    capas.scrollBy({
      left: 300,
      behavior: 'smooth'
    });
  });
});