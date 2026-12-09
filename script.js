
// ANO AUTOMÁTICO NO RODAPÉ

document.getElementById('year').textContent =
    new Date().getFullYear();


// FORMULÁRIO DE WHATSAPP

function sendWhatsApp(e) {

    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();

    const interesse = document.getElementById('interesse').value;

    const mensagem = document.getElementById('mensagem').value.trim();

    const texto =
        `Olá! Meu nome é ${nome}. ` +
        `Tenho interesse em: ${interesse}.` +
        (mensagem ? ` Mensagem: ${mensagem}` : '');

    const telefone = '5569993576865';

    const link =
        'https://wa.me/' +
        telefone +
        '?text=' +
        encodeURIComponent(texto);

    window.open(link, '_blank');

}


// FECHAR MENU AO CLICAR EM UM LINK

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', () => {

        document.querySelector('nav').classList.remove('open');

    });

});
