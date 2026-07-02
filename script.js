
    fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados")
    .then(response => response.json())
    .then(estados => {
        let lista = "";

        estados.forEach(estado => {
            lista += estado.nome + "<br>";
        });
        document.getElementById("root").innerHTML = lista;
    })
    .catch(error => {
        console.error("Erro:", error);
    });

        