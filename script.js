const button = document.getElementById("button")

const selectt = document.getElementById("select")

const dolar = 5.2

const euro = 6.08
const convertvalor = () => {

    const entradaReais = document.getElementById("input").value
    const realvalor = document.getElementById("convertvalor")

    const saida = document.getElementById("saidavl")

    //saida.innerHTML = (entradaReais / dolar)


     realvalor.innerHTML = new Intl.NumberFormat('pt-BR',{style:"currency",currency:"BRL"}

    ).format(entradaReais);




    if (selectt.value === "US$ Dolar americano"){
    saida.innerHTML = new Intl.NumberFormat('en-US',{style:"currency",currency:"USD"}

    ).format(entradaReais / dolar);
    }

    if(selectt.value === "€ Euro" ){
    saida.innerHTML = new Intl.NumberFormat('de-DE',{style:"currency",currency:"EUR"}

    ).format(entradaReais / euro);
    }

    
    
 
}

changetrocar = () => {
    const nome = document.getElementById("para")
    const img = document.getElementById("imgeua")

    
    if (selectt.value === "€ Euro"){
        nome.innerHTML = "Euro"
        img.src = "euro.jpg"
    }
    if (selectt.value === "US$ Dolar americano"){
        nome.innerHTML = "Dólar Americano"
        img.src = "bandeira-dos-estados-unidos-eua-768x404.png"
    }

    convertvalor()
}

button.addEventListener('click', convertvalor )
selectt.addEventListener("change",changetrocar )



