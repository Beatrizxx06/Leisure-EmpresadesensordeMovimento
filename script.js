
function mostrarProdutos() {
    const produtos = document.getElementById('produtos');
    produtos.classList.toggle('active');
    produtos.scrollIntoView({ behavior: 'smooth' });
}




// =================== MENU MOBILE =====================
const nav = document.querySelector('.nav');
const header = document.querySelector('.header');

function toggleMenu() {
    nav.classList.toggle('active');
}

// =================== ANIMAÇÃO AO ROLAR =====================
const elements = document.querySelectorAll('.section, .produto-item, .vendas-item');

function reveal() {
    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 50) {
            el.style.opacity = 1;
            el.style.transform = 'translateY(0)';
        }
    });
}
window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);

// =================== COMENTÁRIOS =====================
const form = document.querySelector('#comentarios form');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Comentário enviado com sucesso!');
        form.reset();
    });
}

// =================== MODO ESCURO =====================
function toggleDarkMode() {
    document.body.classList.toggle('dark');
    localStorage.setItem('darkMode', document.body.classList.contains('dark'));
}
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark');
}
