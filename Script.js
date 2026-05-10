// ============================================================
// INICIALIZAÇÃO DO EMAILJS
// Conecta com o serviço de envio de e-mails usando a chave da conta
// ============================================================
emailjs.init('-UKan_OXrpgNpeNg5');


// ============================================================
// CURSOR PERSONALIZADO
// Substitui o cursor padrão do navegador por um cursor animado.
// São dois elementos: ponto pequeno (segue o mouse na hora) +
// círculo maior (segue com um leve atraso, dando efeito suave)
// ============================================================

const cursor = document.getElementById('cursor');
const cursorFundo = document.getElementById('cursor-fundo');

// Posição real do mouse
let mx = 0, my = 0;

// Posição animada do círculo (começa igual ao mouse)
let fx = 0, fy = 0;

// Atualiza a posição do ponto pequeno instantaneamente
document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.transform = `translate(calc(${mx}px - 50%), calc(${my}px - 50%))`;
});

// Anima o círculo grande suavemente atrás do mouse (efeito de inércia)
(function animar() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    cursorFundo.style.transform = `translate(calc(${fx}px - 50%), calc(${fy}px - 50%))`;
    requestAnimationFrame(animar);
})();

// Aumenta o círculo ao passar o mouse em elementos interativos
document.querySelectorAll('a, button, .aba-filtro, .item-tecnologia, .cartao-projeto, .carta-sobre, .link-contato').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorFundo.style.width = '50px';
        cursorFundo.style.height = '50px';
        cursorFundo.style.borderColor = 'var(--plum)';
    });
    el.addEventListener('mouseleave', () => {
        cursorFundo.style.width = '34px';
        cursorFundo.style.height = '34px';
        cursorFundo.style.borderColor = 'var(--plum-mid)';
    });
});


// ============================================================
// ANIMAÇÃO DE ENTRADA (SCROLL)
// Elementos com a classe "revelar" aparecem com animação
// quando entram na área visível da tela durante o scroll.
// ============================================================
const observador = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revelado'); // Ativa a animação CSS
            observador.unobserve(entry.target);     // Para de observar após revelar (só anima uma vez)
        }
    });
}, { threshold: 0.1 }); // Ativa quando 10% do elemento estiver visível

// Aplica o observador em todos os elementos marcados com a classe "revelar"
document.querySelectorAll('.revelar').forEach(el => observador.observe(el));


// ============================================================
// FILTRO DE PROJETOS
// Exibe apenas os projetos da categoria selecionada.
// Cada cartão no HTML tem data-cat="frontend" ou data-cat="fullstack".
// ============================================================
function filtrarProjetos(categoria, botaoClicado) {
    // Remove o estado ativo de todos os botões de filtro
    document.querySelectorAll('.aba-filtro').forEach(btn => btn.classList.remove('ativo'));

    // Marca o botão clicado como ativo
    botaoClicado.classList.add('ativo');

    // Percorre todos os cartões e mostra/esconde conforme a categoria
    document.querySelectorAll('.cartao-projeto').forEach(cartao => {
        const deveExibir = categoria === 'todos' || cartao.dataset.cat === categoria;

        cartao.style.display = deveExibir ? 'block' : 'none';

        // Adiciona animação de entrada nos cartões que aparecem
        if (deveExibir) cartao.style.animation = 'revelar .4s ease both';
    });
}


// ============================================================
// CLIQUE NOS CARTÕES DE PROJETO
// Abre o link do projeto em uma nova aba ao clicar no cartão.
// O link é definido pelo atributo data-link em cada cartão no HTML.
// Cartões sem data-link não ficam clicáveis.
// ============================================================
document.querySelectorAll('.cartao-projeto').forEach(cartao => {
    const link = cartao.dataset.link;

    if (link) {
        cartao.style.cursor = 'pointer'; // Indica visualmente que é clicável
        cartao.addEventListener('click', () => {
            window.open(link, '_blank'); // Abre em nova aba
        });
    }
});


// ============================================================
// ENVIO DE MENSAGEM (FORMULÁRIO DE CONTATO)
// Coleta os dados do formulário, valida e envia via EmailJS.
// O botão fica desabilitado durante o envio para evitar duplicatas.
// ============================================================
function enviarMensagem(btn) {
    // Coleta os valores dos campos (trim remove espaços extras)
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Valida se todos os campos foram preenchidos
    if (!nome || !email || !mensagem) {
        alert('Preencha todos os campos!');
        return;
    }

    // Feedback visual: desabilita o botão enquanto envia
    btn.textContent = 'Enviando...';
    btn.disabled = true;

    // Envia o e-mail com os dados do formulário
    emailjs.send('service_gdykoce', 'template_9o7h4ik', {
        from_name: nome,
        from_email: email,
        message: mensagem,
    })
        .then(() => {
            // Sucesso: exibe confirmação e limpa os campos
            btn.textContent = 'Mensagem enviada!';
            btn.style.color = '#2e7d32';

            document.getElementById('nome').value = '';
            document.getElementById('email').value = '';
            document.getElementById('mensagem').value = '';

            // Restaura o botão após 3 segundos
            setTimeout(() => {
                btn.textContent = 'Enviar mensagem ✨';
                btn.style.color = 'var(--plum)';
                btn.disabled = false;
            }, 3000);
        })
        .catch(() => {
            // Erro: exibe mensagem de falha e restaura o botão
            btn.textContent = 'Erro ao enviar. Tente novamente.';
            btn.style.color = '#c0392b';

            setTimeout(() => {
                btn.textContent = 'Enviar mensagem ✨';
                btn.style.color = 'var(--plum)';
                btn.disabled = false;
            }, 3000);
        });
}
