let elemento = document.querySelectorAll(".link-producto")

document.addEventListener('keyup', e => {
  if (e.target.matches('#buscador')) {
    if (e.key === 'Escape') e.target.value = '';

    let producto = document.querySelectorAll('.producto')

    producto.forEach(elemento => {
      elemento.textContent
        .toLowerCase()
        .includes(e.target.value.toLowerCase())
        ? elemento.classList.remove('filtro')
        : elemento.classList.add('filtro');
    });
  }
});