let salvos = localStorage.getItem('meusVisitantes');
let visitantes = salvos ? JSON.parse(salvos) : [];
if (visitantes.length > 0) {
    document.getElementById('listaVisitantes').innerText = 'Visitantes: ' + visitantes.join(', ');
}
function verificarTecla(event) {
    if (event.key === 'Enter') {
hello();
    }
}
function hello() {
        let nome = document.getElementById('campoNome').value;

        if (nome) {
            document.getElementById('mensagem').innerText = 'Gratiluz, ' + nome + '!!';
            visitantes.push(nome);
            localStorage.setItem('meusVisitantes', JSON.stringify(visitantes));
            document.getElementById('listaVisitantes').innerText = 'Visitantes: ' + visitantes.join(', ');
        } else {
            document.getElementById('mensagem').innerText = 'Gratiluz, visitante!!';
        }
        document.getElementById('campoNome').value = '';
    }
    function limparHistorico() {
        localStorage.removeItem('meusVisitantes');
        visitantes = [];
        document.getElementById('listaVisitantes').innerText = '';
    }