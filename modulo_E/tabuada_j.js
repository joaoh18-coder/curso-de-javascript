const botao = document.querySelector("#botao")
botao.addEventListener("click", tabuada)
function tabuada(){
    const num = document.querySelector("#num")
    const tab = document.querySelector("#seltab")
    if(num.value.length == 0){
        alert("Digite um numero")
    }else{
        let n = Number(num.value)
        let c = 1
        tab.innerHTML = ""
        while(c <=10){
            let item = document.createElement("option")
            item.value = `tab${c}`
            item.innerText = `${n} x ${c} = ${n * c}`
            tab.appendChild(item)
            c++
        }
    }
}