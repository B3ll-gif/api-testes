async function PegaDog() {

    const resposta = await fetch("https://dog.ceo/api/breeds/image/random")
    
    // const resultadoSpan = document.getElementById("resultado")
    const imagem = document.getElementById("imagemDog")
  
    if(resposta.status == 200){

        const objeto = await resposta.json()
        imagem.src = objeto.message
      // resultadoSpan.innerHTML = objeto.name

    }

    
}

