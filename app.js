let beschikbareSaldo = 1000; 
//array producten koppelen
const producten = {
    aandelen: [
        { value: "aandeel1", label: "Aandeel 1" },
        { value: "aandeel2", label: "Aandeel 2" }
    ],
    crypto: [
        { value: "crypto1", label: "Crypto 1" },
        { value: "crypto2", label: "Crypto 2" }
    ],
    etf: [
        { value: "etf1", label: "ETF 1" },
        { value: "etf2", label: "ETF 2" }
    ],
    vastgoed: [
        { value: "vastgoed1", label: "Vastgoed 1" },
        { value: "vastgoed2", label: "Vastgoed 2" }
    ]
};
//functie voor updaten producten
function updateProducten() {
    const categorie = document.getElementById("categorieen").value;
    const productenSelect = document.getElementById("producten");
    
    productenSelect.innerHTML = '<option value="">Selecteer een product</option>';
    
    if (categorie && producten[categorie]) {
        producten[categorie].forEach(product => {
            const option = document.createElement("option");
            option.value = product.value;
            option.textContent = product.label;
            productenSelect.appendChild(option);
        });
    }
}


  
