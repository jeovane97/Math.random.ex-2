function sorteando() {
 
    
    const menor=Math.ceil(document.getElementById("menor-valor").value)
    const maior=Math.floor(document.getElementById("maior-valor").value)
    
    if( menor >= maior){

    alert("É obrigatório que o primeiro número digitado seja menor que o segundo")
    }

    else{
      const resposta=document.querySelector('.resposta');
      const result=Math.floor(Math.random() * (maior- menor + 1) + menor);
      resposta.innerHTML=result;
      resposta.style.background="#dadadaff";
      resposta.style.transform="rotateY(360deg) translateY(-150px)";
      
      setTimeout(() => {
        resposta.innerHTML='';
          resposta.style.background="";
           resposta.style.transition="2";
           resposta.style.transform=""
      },4000); 

    
}

}
