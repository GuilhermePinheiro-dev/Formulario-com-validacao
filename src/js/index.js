const inputs = document.querySelectorAll(".input")
const btnEnviar = document.querySelector("#btnEnviar")


btnEnviar.addEventListener("click", function(){
    inputs.forEach((input) =>{
        if(input.value == ""){
            input.classList.add("campoObrigatorio")
        }else{
            input.classList.remove("campoObrigatorio")
            input.classList.add("campoCorreto")
        }
        
    })
})

