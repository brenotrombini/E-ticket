function comprar(){
    let tipo = document.getElementById('tipo-ingresso');
    let qtd = parseInt(document.getElementById('qtd').value);

    if (tipo.value == 'pista') {
        comprarPista(qtd);

    } else if (tipo.value == 'superior') {
        comprarSuperior(qtd);

    } else {
        comprarInferior(qtd);
    }
} 

function comprarPista(qtd) {
    let qntDepista = parseInt(document.getElementById('qtd-pista').textContent);
    if (qtd > qntDepista) {
        alert('quantidade indisponivel para compra');
    } else {
        qntDepista = qntDepista - qtd;
        document.getElementById('qtd-pista').textContent = qntDepista 
        alert('compra realizada com sucesso');
    }

}

function comprarSuperior(qtd) {
    let qntDeSuperior = parseInt(document.getElementById('qtd-superior').textContent);
        if (qtd > qntDeSuperior) {
            alert('quantidade indisponivel para commpra')
        } else {
            qntDeSuperior = qntDeSuperior - qtd;
            document.getElementById('qtd-superior').textContent = qntDeSuperior
            alert('compra realizada com sucesso');
    }

 }

 function comprarInferior(qtd) {
    let qntDeInferior = parseInt(document.getElementById('qtd-inferior').textContent);
        if (qtd > qntDeInferior) {
            alert('quantidade indisponivel para commpra')
        } else {
            qntDeInferior = qntDeInferior - qtd;
            document.getElementById('qtd-inferior').textContent = qntDeInferior
            alert('compra realizada com sucesso');
    }

 }
