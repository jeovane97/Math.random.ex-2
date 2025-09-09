function sorteando() {

    const menor=Math.ceil(document.getElementById("menor-valor").value)
    const maior=Math.floor(document.getElementById("maior-valor").value)
    
    const result=Math.floor(Math.random() * (maior- menor + 1) + menor);
    alert( result)
}

