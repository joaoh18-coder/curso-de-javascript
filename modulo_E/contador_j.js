const botao1 = document.querySelector("#botao1")
botao1.addEventListener("click", contar)
function contar(){
    const inicio = Number(document.querySelector("#num1").value)
    const fim = Number(document.querySelector("#num2").value)
    const passo = Number(document.querySelector("#num3").value)
    const res = document.querySelector("#res")
    if(inicio == 0|| fim == 0|| passo ==0){
        alert("[ERRO] faltam dados")
    }else{
        res.innerHTML = "contando:"
    }
    if(inicio < fim){
        //contagem crescente
        for(let c = inicio;c < fim;c += passo){
            res.innerHTML += `${c} \u{1F449}`
        }
        res.innerHTML += `\u{1F3C1}`
    }else{
        //contagem regressiva
        for(let c = inicio;c > fim;c -= passo){
            res.innerHTML += `${c} \u{1F449}`
        }
        res.innerHTML += `\u{1F3C1}`
    }
}