function hello() {
        let nome = document.getElementById('campoNome').value;

        if (nome) {
            document.getElementById('mensagem').innerText = 'Gratiluz, ' + nome + '!!';
        } else {
            document.getElementById('mensagem').innerText = 'Gratiluz, visitante!!';
        }
    }