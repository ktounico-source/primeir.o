function verificarTecla(event) {
    if (event.key === 'Enter') {
hello();
    }
}
function hello() {
        let nome = document.getElementById('campoNome').value;

        if (nome) {
            document.getElementById('mensagem').innerText = 'Gratiluz, ' + nome + '!!';
        } else {
            document.getElementById('mensagem').innerText = 'Gratiluz, visitante!!';
        }
        document.getElementById('campoNome').value = '';
    }