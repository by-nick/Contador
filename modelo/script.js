function contar(){
    var inicio = document.getElementById('txtIni')
    var fim = document.getElementById('txtFim')
    var passo = document.getElementById('txtPas')
    var res = document.getElementById('res')

    if (txtIni.value.length == 0 || txtFim.value.length == 0 || txtPas == 0){
        alert(`[ERRO!] Está faltando dados`)
    } else if (txtIni.value == 0 || txtFim.value == 0 || txtPas == 0){
        alert(`[ERRO!] Está faltando dados`)
    }else{
        res.innerHTML = `Contando: `
        var i = Number(inicio.value) //transforma os valores das var. em numero
        var f = Number(fim.value)
        var p = Number(passo.value)

        if (p<=0){
            alert('Passo inválido! Considerando passo 1')
            p = 1
        }

        if(i<f){
            //contagem crescente
            for (var c = i; c <= f; c+= p){
                res.innerHTML += `${c} \u{1F449}`
            }
        }else{
            //conatagem decrescente
            for(var c = i; c >= f; c-=p){
                res.innerHTML += `${c} \u{1F449}`
            }
        }
        res.innerHTML += `${c} \u{1F3C1}`


        

    }
}