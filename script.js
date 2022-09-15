const botao = document.querySelector('#button');
const email = document.querySelector('#email');
const senha = document.querySelector('#senha');

botao.addEventListener('click', () => {
  if (email.value !== 'tryber@teste.com' && senha.value !== 123456) {
    alert('Email ou senha inválidos.');
  } else {
    alert('Olá, Tryber!');
  }
});

function habilitarBotao() {
  const submitBtn = document.querySelector('#submit-btn');
  const agreement = document.querySelector('#agreement');
  submitBtn.disabled = !agreement.checked;
}

const agreement = document.querySelector('#agreement');
agreement.addEventListener('change', habilitarBotao);
