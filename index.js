function abrirModal(){
    overlay.classList.add("active");
    criarTarefa.classList.add("active");
}

function fecharModal(){
    overlay.classList.remove("active");
    criarTarefa.classList.remove("active");
}

function buscarTarefas(){
    fetch("http://localhost:3000/tarefas")
    .then(res => res.json())
    .then(res => {
        inserirTarefas(res);
    })
} buscarTarefas();

function inserirTarefas(listadeTarefas){
    if(listadeTarefas.length > 0){
        lista.innerHTML = ""
        listadeTarefas.map (tarefa => {
            lista.innerHTML +=  ` 
                    <li>
                    <h5>${tarefa.titulo}</h5>
                    <p>${tarefa.descricao}</p>
                    <div class="actions">
                    <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" onclick ="deletarTarefa(${tarefa.id})" 
                    fill="currentColor" viewBox="0 0 24 24" >
                    <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
                    <path d="M17 6V4c0-1.1-.9-2-2-2H9c-1.1 0-2 .9-2 2v2H2v2h2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8h2V6zM9 4h6v2H9zM6 20V8h12v12z"></path><path d="M9 10h2v8H9zm4 0h2v8h-2z"></path>
                    </svg>
                    </div>
                </li>
            `;
        })
    }
}
function novaTarefa(){
    event.preventDefault();
    let tarefa= {
        titulo: titulo.value,
        descricao: descricao.value
    }

    fetch("http://localhost:3000/tarefas", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(tarefa)
    })
    .then(res => res.json())
    .then(res => {
        fecharModal();
        buscarTarefas();
        let form = document.querySelector("#criarTarefa form");
        form.reset();
    });
}

function deletarTarefa(id){
    fetch(`http://localhost:3000/tarefas/${id}`, {
        method: "DELETE",
    })
    .then(res => res.json())
    .then(res => {
        alert("Tarefa deletada com sucesso");
        buscarTarefas();
    })
}

function pesquisarTarefa(){
    let lis = document.querySelectorAll("ul li");
    let termoBusca = busca.value.toLowerCase();
     if(termoBusca.length > 0){
        lis.forEach(li => {
            let tituloCard = li.children[0].innerText.toLowerCase();
            let descricaoCard = li.children[1].innerText.toLowerCase();

            if(!tituloCard.includes(termoBusca) && !descricaoCard.includes(termoBusca)){
                li.classList.add('oculto');
            }else{
                li.classList.remove('oculto');
            }
        })
    }else{
         lis.forEach(li => {
            li.classList.remove('oculto');
         })
    }

}