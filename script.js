let pila = [];

const movimientos = ["Avanzar","Saltar","Atacar","Defender"];

function render(){
    const stackDiv = document.getElementById("stack");
    stackDiv.innerHTML = "";

    // Mostrar desde el último al primero (LIFO visual)
    for(let i = pila.length - 1; i >= 0; i--){
        const div = document.createElement("div");
        div.className = "item";

        // Etiqueta TOP al último elemento
        if(i === pila.length - 1){
            div.textContent = "🔝 " + pila[i];
        } else {
            div.textContent = pila[i];
        }

        stackDiv.appendChild(div);
    }

    // Total
    document.getElementById("total").textContent = pila.length;

    // Último
    document.getElementById("ultimo").textContent = pila.length > 0 
        ? pila[pila.length - 1] 
        : "-";
}

function pushMovimiento(){
    const random = movimientos[Math.floor(Math.random()*movimientos.length)];
    pila.push(random);
    render();
}

function popMovimiento(){
    if(pila.length > 0){
        let eliminado = pila.pop();
        alert("Se eliminó: " + eliminado);
        render();
    }else{
        alert("No hay movimientos para deshacer");
    }
}

function peekMovimiento(){
    if(pila.length > 0){
        alert("Último movimiento (TOP): " + pila[pila.length-1]);
    }else{
        alert("Pila vacía");
    }
}