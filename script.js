const formatoMoeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

let gastos = JSON.parse(localStorage.getItem('gastos') || '[]');

function salvar() {
  localStorage.setItem('gastos', JSON.stringify(gastos));
}

function mostrar() {
  const lista = document.getElementById('lista');
  lista.innerHTML = '';

  let total = 0;
  gastos.forEach((gasto, indice) => {
    total += gasto.valor;
    const item = document.createElement('li');
    item.innerHTML = `<span>${gasto.descricao} (${gasto.categoria})<br><strong>${formatoMoeda.format(gasto.valor)}</strong></span>`;
    const botao = document.createElement('button');
    botao.textContent = 'Excluir';
    botao.addEventListener('click', () => {
      gastos.splice(indice, 1);
      salvar();
      mostrar();
    });
    item.appendChild(botao);
    lista.appendChild(item);
  });

  document.getElementById('total').textContent = formatoMoeda.format(total);
}

document.getElementById('adicionar').addEventListener('click', () => {
  const descricao = document.getElementById('descricao').value.trim();
  const valor = Number(document.getElementById('valor').value);
  const categoria = document.getElementById('categoria').value;

  if (!descricao || !valor || valor <= 0) {
    alert('Preencha a descrição e um valor maior que zero.');
    return;
  }

  gastos.push({ descricao, valor, categoria });
  salvar();
  mostrar();
  document.getElementById('descricao').value = '';
  document.getElementById('valor').value = '';
});

mostrar();
