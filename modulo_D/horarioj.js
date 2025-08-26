function carregar(){
const mensagem = document.getElementById("msg")
const imagem = document.getElementById("imagem")
const data = new Date()
let hora = data.getHours() //comando novo
let nome_horario = " "
if (hora > 0 && hora < 12){
    imagem.src = "imagens_guanabara/manha.png" //comando novo
    document.body.style.background = "#e2cd9f" //comando novo
    nome_horario = "manhã"
}else if(hora >= 12 && hora < 18){
    imagem.src = "imagens_guanabara/por_do_sol.png"
    document.body.style.background = "#b9846f"
    nome_horario = "tarde"
}else{
    imagem.src = "imagens_guanabara/noite.png"
    document.body.style.background = "#002E63"
    nome_horario = "noite"
}
mensagem.innerText = `são ${hora} horas da ${nome_horario}`
}
carregar()