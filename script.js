const button = document.getElementById("button")

const selectt = document.getElementById("select")

let dolar = 0;
let euro = 0;

const convertvalor = async () => {

    const entradaReais = document.getElementById("input").value
    const realvalor = document.getElementById("convertvalor")

    const saida = document.getElementById("saidavl")

    // Validar se o valor foi preenchido
    if (!entradaReais || isNaN(entradaReais)) {
        realvalor.innerHTML = new Intl.NumberFormat('pt-BR', { style: "currency", currency: "BRL" }).format(0);
        saida.innerHTML = new Intl.NumberFormat('en-US', { style: "currency", currency: "USD" }).format(0);
        return;
    }

    // Buscar as cotações da API
    try {
        const api = await fetch("https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,BTC-BRL")
            .then(response => response.json())

        dolar = parseFloat(api.USDBRL.high);
        euro = parseFloat(api.EURBRL.high);

        // Exibir o valor em reais
        realvalor.innerHTML = new Intl.NumberFormat('pt-BR', { style: "currency", currency: "BRL" })
            .format(entradaReais);

        // Converter para a moeda selecionada
        if (selectt.value === "US$ Dolar americano") {
            saida.innerHTML = new Intl.NumberFormat('en-US', { style: "currency", currency: "USD" })
                .format(entradaReais / dolar);
        }

        if (selectt.value === "€ Euro") {
            saida.innerHTML = new Intl.NumberFormat('de-DE', { style: "currency", currency: "EUR" })
                .format(entradaReais / euro);
        }

    } catch (error) {
        console.error("Erro ao buscar cotações:", error);
        alert("Erro ao buscar cotações. Tente novamente.");
    }
}

const changetrocar = () => {
    const nome = document.getElementById("para")
    const img = document.getElementById("imgeua")

    if (selectt.value === "€ Euro") {
        nome.innerHTML = "Euro"
        img.src = "euro.jpg"
    }
    if (selectt.value === "US$ Dolar americano") {
        nome.innerHTML = "Dólar Americano"
        img.src = "bandeira-dos-estados-unidos-eua-768x404.png"
    }

    convertvalor()
}

button.addEventListener('click', convertvalor)
selectt.addEventListener("change", changetrocar)
