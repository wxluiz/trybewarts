const botao = document.querySelector("#button");
const email = document.querySelector("#email");
const senha = document.querySelector("#senha");

botao.addEventListener('click', function(){
    if(email.value != "tryber@teste.com" && senha.value != 123456){
        alert("Email ou senha inválidos.");
    }
    else {
        alert("Olá, Tryber!");
    }
})