const botaoa = document.querySelector("#botao_a")
botaoa.addEventListener("click", adicionar)
let num = document.querySelector("#fnum")
let lista = document.querySelector("#flista")
let res = document.querySelector("#res")
let valores= []
const botaof = document.querySelector("#botao_f")
botaof.addEventListener("click", finalizar)
function isnumero (n){
    if(Number(n) >= 1 && Number(n) <= 100){
        return true
    }else{
        return false
    }
}
function inlista(n, l){
    if(l.indexOf(Number(n)) != -1){
        return true
    } else{
        return false
    }
}
function adicionar(){
    if (isnumero(num.value) && !inlista(num.value, valores)){
        valores.push(Number(num.value))
        let item = document.createElement("option")
        item.innerText = `valor ${num.value} adcionando`
        lista.appendChild(item)
    }else{
        alert('valor inválido ou já encontrado na lista')
    }
    num.value =""
    num.focus() //camando novo
}

function finalizar(){
    if (valores.length == 0){
        alert("Adicione vlaores antes de finalizar")
    } else{
        let totalN = valores.length
        let maior = valores[0]
        let menor = valores[0]
        let soma = 0
        let media = 0
        for (let pos in valores){
            soma += valores[pos]
            if (valores[pos] >maior){
                maior = valores[pos]
            }
            if(valores[pos] < menor){
                menor = valores[pos]
            }
        }
        media = soma / totalN
        res.innerHTML = " "
        res.innerHTML += `<p>Ao todo temos ${totalN} numeros cadastrados</p>`
        res.innerHTML += `<p> o maior valor informado é ${maior}</p>`
        res.innerHTML += `<p> o menor valor informado é ${menor}</p>`
        res.innerHTML += `<P> Somando todos os valores temos ${soma}</p>`
        res.innerHTML += `<p> a media dos valores é ${media}</p>`
    }
}