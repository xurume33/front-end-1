const inputUpload = document.getElementById('meu-upload')
const nome = document.getElementById("nome")
const button = document.getElementById("btn")



inputUpload.addEventListener('change', function (event) {

    const arquivo = event.target.files[0]

    if (arquivo) {
        url_imagem = arquivo.name
        console.log(nomeDaImagem)
    } else {
        console.log("Nenhum arquivo selecionado.");
    }
});


button.addEventListener("click", () => {
console.log(nome.value)
});


async function crtiarUsuario() {
    const novoUsuario = { nome: 'afolou', imagem: ''};

    const resposta = await fetch('http://localhost:3000', {
        method: 'POST',
        headers: {
            'Content-Type': 'aplication/json'
        },
        body: JSON.stringify(novoUsuario)   
    });

    const resultado = await resposta.json();
    console.log('Criado com sucesso:', resultado);
}