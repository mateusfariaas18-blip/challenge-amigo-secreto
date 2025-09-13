let amigos = [];

function adicionarAmigo() {
  const input = document.getElementById('amigo');
  const nome = (input.value || '').trim();

  if (!nome) {
    alert('Por favor, insira um nome.');
    return;
  }

  amigos.push(nome);
  input.value = '';
  atualizarLista();
  input.focus();
}

function atualizarLista() {
  const lista = document.getElementById('listaAmigos');
  if (!lista) return;

  lista.innerHTML = '';
  amigos.forEach((nome) => {
    const li = document.createElement('li');
    li.textContent = nome;
    lista.appendChild(li);
  });
}

function sortearAmigo() {
  const ulResultado = document.getElementById('resultado');
  if (!ulResultado) return;

  if (amigos.length === 0) {
    alert('Nenhum amigo cadastrado para sortear.');
    ulResultado.innerHTML = '';
    return;
  }

  const idx = Math.floor(Math.random() * amigos.length);
  const sorteado = amigos[idx];

  ulResultado.innerHTML = '';
  const li = document.createElement('li');
  li.innerHTML = 'O amigo secreto sorteado é: <strong>' + sorteado + '</strong>';
  ulResultado.appendChild(li);
}

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('amigo');
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') adicionarAmigo();
    });
  }
  atualizarLista();
});