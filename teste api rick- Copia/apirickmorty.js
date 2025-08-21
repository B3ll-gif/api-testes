async function PegaPersonagem() {

   const numero = Math.floor(Math.random() * (100 - 1) + 1)
    const resposta = await fetch(`https://rickandmortyapi.com/api/character/${numero}`)
    
    const resultadoSpan = document.getElementById("resultado")
    const imagem = document.getElementById("imagemPersonagem")
  
    if(resposta.status == 200){

        const objeto = await resposta.json()
        imagem.src = objeto.image
      resultadoSpan.innerHTML = objeto.name

    }

    
}

