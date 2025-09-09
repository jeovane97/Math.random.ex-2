function sorteando() {
 
    
    const menor=Math.ceil(document.getElementById("menor-valor").value)
    const maior=Math.floor(document.getElementById("maior-valor").value)
    
    if( menor >= maior){

    alert("É obrigatório que o primeiro número digitado seja menor que o segundo")
    }

    else{
      const result=Math.floor(Math.random() * (maior- menor + 1) + menor);
    alert( result)

       

    
}

}
