class IMC {
    calcularIMC (peso, altura){
        return peso / ((altura * altura)/10000);
    }

    calcularCategoria (imc){
        if (imc < 18.5) {
          return { categoria: "Bajo peso", img: "img/bajopeso.png" };
        } else if (imc < 25) {
          return { categoria: "Peso saludable", img: "img/normal.png" };
        } else if (imc < 30) {
          return { categoria: "Sobrepeso", img: "img/sobrepeso.png" };
        } else if (imc < 35){
            return {categoria: "Obesidad clase 1", img: "img/obesidad.png"};
        } else if (imc < 40){
            return {categoria: "Obesidad clase 2", img: "img/obesidad.png"};
        } else {
            return {categoria: "Obesidad clase 3 (severa)", img: "img/obesidad.png"};
        }
    }

}

const calculador = new IMC ();

document.getElementById('btnCalcular').addEventListener('click',()=>{
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultado = document.getElementById('resultado');
    const resultadoIMG = document.getElementById('resultadoIMG');


    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        alert('Ingresa valores válidos.');
        return;
    }

    const imc = calculador.calcularIMC(peso,altura);
    const {categoria, img}= calculador.calcularCategoria(imc);
    
    resultado.innerHTML = `  
    <p>Tu IMC es igual a: ${imc.toFixed(2)}</p>
        <p>Estás en la categoría de: ${categoria} </p>
        <img src="${img}" alt="${categoria}" width="300">
    `;

    resultadoIMG.src = img;

});