function starterFinal() {
    let n1, n2, contagem;
    let mensagem = "";


   
  
    n1 = parseInt(prompt("Digite o primeiro valor:"));


    n2 = parseInt(prompt("Digite o segundo número :"));

    
    while (n1 > n2) {
         alert("Valor inválido. Digite um valor maior que " + n1 + "para iniciar a contagem");

         n2 = parseInt(prompt ("Digite um valor maior que " + n1 + "para iniciar a contagem"));
        
    }

        for (contagem = n1; contagem <= n2; contagem++) {

         if (contagem === n1 ) {
            mensagem = mensagem  + n1 + "-" + "STARTER \n";

        } else if (contagem === n2) {

            mensagem = mensagem + n2 + "-" + "FINAL \n";

        } else{
            mensagem = mensagem + contagem + "\n";

        }
    
            
        }

    alert(mensagem);
}


    
