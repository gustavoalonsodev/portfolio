// Abas acessíveis: clique ou use as setas do teclado.
const abas = [...document.querySelectorAll('[role="tab"]')];
function selecionar(aba) {
  abas.forEach(item => {
    const ativa = item === aba;
    item.setAttribute('aria-selected', String(ativa));
    item.tabIndex = ativa ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !ativa;
  });
}
abas.forEach((aba, i) => {
  aba.addEventListener('click', () => selecionar(aba));
  aba.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
    e.preventDefault();
    const destino = abas[e.key === 'Home' ? 0 : e.key === 'End' ? abas.length-1 : (i + (e.key === 'ArrowLeft' ? -1 : 1) + abas.length) % abas.length];
    selecionar(destino); destino.focus();
  });
});
// Terminal simulado: somente comandos predefinidos, sem executar código externo.
const saida = document.querySelector('#saida');
const campo = document.querySelector('#comando');
const respostas = {
  help: 'Comandos: help, about, skills, projects, contact, clear',
  about: 'Estudante de Ciência da Computação — CEUNSP, 2º semestre.',
  skills: 'C, Python, lógica, estruturas de dados, HTML, CSS e Git.',
  projects: 'Saudosa Maloca Bar: cardápio e cadastro de pedidos em HTML, CSS e JavaScript.',
  contact: 'GitHub: gustavoalonsodev | Consulte a seção Contato.'
};
function linha(texto, classe='') {
  const div = document.createElement('div');
  div.textContent = texto; div.className = classe; saida.append(div);
  saida.scrollTop = saida.scrollHeight;
}
document.querySelector('#terminal-form').addEventListener('submit', e => {
  e.preventDefault();
  const comando = campo.value.trim().toLowerCase(); campo.value = '';
  if (!comando) return;
  if (comando === 'clear') { saida.replaceChildren(); return; }
  linha('visitor@ga:~$ '+comando, 'entrada');
  linha(Object.prototype.hasOwnProperty.call(respostas, comando) ? respostas[comando] : 'Comando desconhecido. Digite help.');
});
// Digitação discreta no terminal, respeitando movimento reduzido.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const mensagem = saida.firstElementChild;
  const texto = mensagem.textContent; let i = 0;
  mensagem.textContent = '';
  const timer = setInterval(() => {
    if (!mensagem.isConnected || i >= texto.length) { clearInterval(timer); return; }
    mensagem.textContent = texto.slice(0, ++i);
  }, 22);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('revelado'); observer.unobserve(entry.target); }
    }), {threshold:.12});
    document.querySelectorAll('main section').forEach(section => observer.observe(section));
  }
}

// Copiar e-mail, com alternativa para navegadores sem acesso ao clipboard.
const botaoEmail = document.querySelector('#copiar-email');
const emailStatus = document.querySelector('#email-status');
botaoEmail.addEventListener('click', async () => {
  const email = botaoEmail.dataset.email;
  let copiado = false;
  try {
    await navigator.clipboard.writeText(email);
    copiado = true;
  } catch {
    const campo = document.createElement('textarea');
    campo.value = email;
    campo.style.position = 'fixed';
    campo.style.opacity = '0';
    document.body.append(campo);
    campo.select();
    try { copiado = document.execCommand('copy'); } catch {}
    campo.remove();
    botaoEmail.focus();
  }
  emailStatus.hidden = copiado;
  emailStatus.textContent = copiado ? '' : 'Copie o endereço manualmente: ' + email;
  botaoEmail.querySelector('small').textContent = copiado ? 'Copiado!' : 'Copiar endereço';
});
