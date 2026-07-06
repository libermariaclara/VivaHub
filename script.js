function adicionar(){
    let tarefa = document.getElementById("tarefa").value;

    if(tarefa === ""){
        alert("Digite uma tarefa!");
        return;
    }

    let lista = document.getElementById("lista");
    let item = document.createElement("li");

    item.textContent = tarefa;

    lista.appendChild(item);

    document.getElementById("tarefa").value = "";
}