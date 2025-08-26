function verificar(){
    const data = new Date() //comando novo
    const ano = data.getFullYear() //comando novo
    const fano = document.querySelector("#textano")
    const res = document.querySelector("#res")
    if(fano.value.length == 0 || fano.value > ano){
        alert("[ERRO] verifique os dados e tente novamente")
    }else{
        let fsex = document.getElementsByName("radsex")
        let idade = ano - Number(fano.value)
        let genero = ""
        let img = document.createElement("img") //comando novo
        img.setAttribute("id", "foto")  //comando novo
        if(fsex[0].checked){
            genero = "Homem"
            if ( idade >=0 && idade < 10){
                img.setAttribute("src", "imagens_guanabara/menino.png")
            }else if(idade <= 25){
                img.setAttribute("src", "imagens_guanabara/jovem_h.png")
            }else if(idade <= 59){
                img.setAttribute("src", "imagens_guanabara/adulto.png")
            }else{
                img.setAttribute("src", "imagens_guanabara/velho.png")
            }
        }
        if(fsex[1].checked){
            genero = "Mulher"
            if ( idade >=0 && idade < 10){
                img.setAttribute("src", "imagens_guanabara/menina.png")
            }else if(idade < 21){
                img.setAttribute("src", "imagens_guanabara/jovem_m.png")
            }else if(idade <59){
                img.setAttribute("src", "imagens_guanabara/adulta.png")
            }else{
                img.setAttribute("src", "imagens_guanabara/velha.png")
            }
        }
        res.style.textAlign = "center" //comando novo
        res.innerHTML = `Detectamos ${genero} com ${idade} anos`
        res.appendChild(img)//comando novo
    }
}