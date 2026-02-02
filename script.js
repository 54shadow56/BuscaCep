document.getElementById("buscar").addEventListener("click", function () {

    const cep = document.getElementById("cep").value;
    const resultado = document.getElementById("resultado")
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(res => res.json())
        .then(data => {
            if (data.logradouro == undefined) {

                resultado.innerHTML = "cep inexistente"
            } else {

                document.getElementById("resultado").innerHTML = `
<h2 class = "cep-titulo"> CEP : ${data.cep}</h2>
<p><strong>Rua</strong> ${data.logradouro}</p>
<p><strong>Bairro</strong> ${data.bairro}</p>
<p><strong>Cidade</strong> ${data.localidade}</p>
<p><strong>Estado</strong> ${data.uf}</p>
`;
            }
resultado.style.display = "block"
document.getElementById("buscar").style.display = "none";
document.getElementById("resetar").style.display = "inline-block";

        })
});
document.getElementById("resetar").addEventListener("click", function () {
    document.getElementById("cep").value = "";        
    document.getElementById("resultado").innerHTML = ""; 
    document.getElementById("resultado").style.display = "none";
    
    document.getElementById("resetar").style.display = "none";
    document.getElementById("buscar").style.display = "inline-block";

});