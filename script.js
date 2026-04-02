const { response } = require("express")

const button = document.getElementById("button")

const selectt = document.getElementById("select")

const dolar = api.USDBRL.high
const euro = api.EURBRL.high


const convertvalor =  async () => {

    const entradaReais = document.getElementById("input").value
    const realvalor = document.getElementById("convertvalor")

    const saida = document.getElementById("saidavl")

    //saida.innerHTML = (entradaReais / dolar)


     realvalor.innerHTML = new Intl.NumberFormat('pt-BR',{style:"currency",currency:"BRL"}

    ).format(entradaReais);

    const api =  await fetch(" https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,BTC-BRL").then(response => response.json())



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



