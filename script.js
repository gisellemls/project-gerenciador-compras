const inputItem = document.querySelector('.input-2')
const button = document.querySelector('.but')
const listaCompleta = document.querySelector(".container-lista")
const mensagemRemover = document.querySelector('.mensagem-alerta')
const FecharMensagem = document.querySelector('.alert-button')
const Select = document.querySelector('.select-categoria')
const btnLimpar = document.querySelector('.btn-limpar')

// Variável para armazenar o ID do timeout da mensagem de item removido //
let timeoutId;



// Função para adicionar um item á lista //
function ChamandoLista() {
    const valorInput = inputItem.value;
    const categoriaSelecionada = Select.value;



    AdicionarItens(valorInput, false, categoriaSelecionada);

    // 1. Validação
    if (valorInput.trim() === '') {
        alert("Preencha o campo para adicionar a lista!");
        return;
    }


    // 3. Salva
    SalvarLista();

    // 4. Limpa e foca no input
    inputItem.value = "";
    inputItem.focus();



}



// Função para mostrar a mensagem de item removido e ocultá-la após um tempo //
function mostrarMensagem() {

    // Limpa o timeout anterior, se existir, para evitar múltiplas mensagens sobrepostas //
    if (timeoutId) {
        clearTimeout(timeoutId)
    }


    mensagemRemover.style.display = 'flex'

    // Pequeno atraso para garantir que a transição de opacidade funcione corretamente //
    setTimeout(() => {

        mensagemRemover.style.opacity = '1'

    }, 10)


    timeoutId = setTimeout(() => {
        mensagemRemover.style.opacity = '0'

        setTimeout(() => {

            if (mensagemRemover.style.opacity === '0') {
                mensagemRemover.style.display = 'none'
            }

        }, 500);

    }, 4000);

}

// Se o botão de fechar a mensagem existir, adiciona um evento de clique para ocultar a mensagem imediatamente //
if (FecharMensagem) {

    FecharMensagem.addEventListener('click', () => {

        mensagemRemover.style.display = 'none'
    })

}


function SalvarLista() {
    const itensHtml = document.querySelectorAll('.lista-item');
    const Listavazia = [];

    itensHtml.forEach(item => {
        // Busca os elementos
        const elementoTexto = item.querySelector('.item-text');
        const checkbox = item.querySelector('input[type="checkbox"]');


        const categoriaItem = item.dataset.categoria || 'outros';





        // SÓ SALVA SE O ITEM ESTIVER COMPLETO (Texto + Checkbox)
        // Se o elementoTexto for null (como no caso da Carne Moida), ele pula e não trava!
        if (elementoTexto && checkbox) {
            Listavazia.push({
                texto: elementoTexto.innerText,
                concluido: checkbox.checked,
                categoria: categoriaItem
            });
        }
    });

    localStorage.setItem('minhalista', JSON.stringify(Listavazia));
}

// Função para carregar a lista do localStorage quando a página é carregada //
function CarregarLista() {

    const itensSalvos = localStorage.getItem('minhalista')

    if (itensSalvos) {
        const listaArray = JSON.parse(itensSalvos)

        listaArray.forEach(item => {
            AdicionarItens(item.texto, item.concluido, item.categoria || 'outros')

        })
    }
}


// Essa função é a responsável oficial por criar elementos //
function AdicionarItens(texto, concluido = false, categoria = 'outros') {
    const novaLi = document.createElement('li');
    novaLi.classList.add('lista-item');

    // Adiciona a classe para a cor da borda com base na categoria selecionada //
    novaLi.classList.add(`tag-${categoria}`);

    // Salva no dataset
    novaLi.dataset.categoria = categoria;

    // O conteúdo HTML do item, incluindo o checkbox, a categoria e o texto //
    novaLi.innerHTML = `
        <label class="left">
            <input type="checkbox" ${concluido ? 'checked' : ''}>
            <span class="checkmark"></span>
            
            <span class="etiqueta-categoria">${categoria}</span>
            
            <span class="item-text">${texto}</span>
        </label>
        <button class="delete">
            <img src="./assets/icon delete.png" alt="icone-deletar">
        </button>
    `;

    console.log('item adicionado:', { categoria, texto, concluido })


    // Adiciona os eventos de mudança do checkbox e clique do botão de deletar //
    const checkbox = novaLi.querySelector('input[type="checkbox"]');
    checkbox.addEventListener('change', SalvarLista);

    const buttonDelete = novaLi.querySelector('.delete');
    buttonDelete.addEventListener('click', () => {
        if (confirm('Tem certeza?')) {
            novaLi.remove();
            mostrarMensagem();
            SalvarLista();
        }
    });

    // O PREPEND coloca o item como o primeiro da lista!
    listaCompleta.prepend(novaLi);
    listaCompleta.appendChild(novaLi);
}


CarregarLista()


function LimparTodaLista() {
    // Só executa se o usuário confirmar
    if (confirm("Tem certeza que deseja apagar tudo?")) {
        // 1. Limpa a tela (visual)
        listaCompleta.innerHTML = '';

        // 2. Limpa a memória do navegador (localStorage)
        localStorage.removeItem('minhalista');

        // 3. Foca no input para recomeçar
        inputItem.focus();
    }
}


// Se o botão de limpar toda a lista existir, adiciona um evento de clique para chamar a função de limpeza //
if (btnLimpar) {
    btnLimpar.addEventListener('click', LimparTodaLista);


}

// Evento de clique para o botão "Adicionar" e evento de tecla "Enter" para o input //
button.addEventListener("click", ChamandoLista)
inputItem.addEventListener('keyup', (event) => {


    if (event.key === 'Enter') {
        ChamandoLista()
    }




})








