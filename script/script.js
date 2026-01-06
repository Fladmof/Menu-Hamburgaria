/* Pegando os elementos */
let btnProduto = document.getElementsByClassName('btnItem')
let carConta = document.querySelector('#contador')
let horario = document.getElementById("horario")
let carrinho = document.getElementById("btnFooter")
let verCarrinho = document.getElementById("desapeer")
let closeBtn = document.getElementById("closeBtn")
let endereco = document.getElementById("adress")
let alerta = document.getElementById("alerta")
let subPedido = document.getElementById("finalizarPedido")
let menu = document.getElementById("menu")
let cardItems = document.getElementById("cardItems")
let todoDinheiro = document.getElementById("total")
let footer = document.getElementById("footer")

const cart = []
/* Configurando o horário de funcionamento da empresa */
let hora = new Date().getHours()
if (hora >= 18 && hora <= 22) {
    horario.style.backgroundColor="#54CC0A"
} else {
    horario.style.backgroundColor="#FF3131"
}
/* Aparecimento do Carrinho*/
carrinho.addEventListener("click", function(){
    mostraItens()
    console.log("Abriu o Carrinho")
    verCarrinho.style.display="flex"
    footer.style.display="none"
})
closeBtn.addEventListener("click", function(){
    console.log("Fechou o Carrinho")
    verCarrinho.style.display="none"
    footer.style.display="flex"
})
verCarrinho.addEventListener("click", function(event){
    if(event.target === verCarrinho) {
        verCarrinho.style.display="none"
        footer.style.display="flex"
        console.log("Fechou o Carrinho")
    }
})

/* Pegando e Configurando o Endereço */

subPedido.addEventListener("click", function(event){
    let inputValue = event.target.value
    console.log(inputValue)
})

/* Fazendo o mapeamento dos botões de adiciconar produtos */
menu.addEventListener("click", function(event){
   let conteuBtn = event.target.closest(".btnItem")
   let proNome = conteuBtn.getAttribute("data-name")
   let proPreco = parseFloat(conteuBtn.getAttribute("data-price"))
   addToCard(proNome, proPreco)
})

/* Criando a função para adicionar produtos ao carrinho */
function addToCard(name, price) {
    const existeItem = cart.find(item => item.name === name)
    if(existeItem){
        existeItem.quantidade += 1
    } else {
        cart.push({
        name,
        price,
        quantidade:1
    })
}

    mostraItens()
}
/* Espelhando os elementos no card */
function mostraItens() {

    cardItems.innerHTML = ""
    
    let total = 0

    cart.forEach(item => {
        const cartItemElement = document.createElement("div")

        cartItemElement.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
            <div>
                <p style="font-weight: 700;">${item.name}</p>
                <p> Quantidade: ${item.quantidade}</p>
                <P style="font-size: medium; margin-top: 2px;">${item.price}KZ</P>
            </div>
            <button style="background: transparent;background-color: red; padding: 5px" class="remove-itens" data-name="${item.name}">
                Remover
            </button>
        </div>
        <hr>
        <br>
        `

        total += item.price * item.quantidade

        cardItems.appendChild(cartItemElement)
    })
    /* Calculando a quantidade de produto */
    carConta.textContent = cart.length
    /* Transformando na moeda local */
    todoDinheiro.textContent = total.toLocaleString("pt", {
        style:"currency",
        currency: "AOA"
    })
    
}

/* Criando a função deletar */
cardItems.addEventListener("click", function(event){
if(event.target.classList.contains("remove-itens")){
    const name = event.target.getAttribute("data-name")
    removeItemCard(name)
}

})
function removeItemCard(name){
    const index = cart.findIndex(item => item.name === name)
    if(index !== -1) {
        const item = cart[index]

        if(item.quantidade > 1){
            item.quantidade -= 1
            mostraItens()
            return
        }

        cart.splice(index, 1)
        mostraItens()
    }    
}

endereco.addEventListener("click", function(event){
    let enderecoValue = event.target.value
    if(enderecoValue !== "") {
        alerta.style.display="none"
        endereco.style.border="1px solid black"
    }
})
/*Criando o envio do pedido */
subPedido.addEventListener("click", function(){
    if (hora >= 18 && hora <= 22) {
            let cartFull = cart.map((item)=>{
            return(`O pedido é o seguinte. Nome do pedido: ${item.name} Quantidade: ${item.quantidade}  Preço: ${item.price}`)}).join("")
    
        const message = encodeURIComponent(cartFull)
        const phone = "932103516"

        window.open(`https://wa.me/${phone}?text=${message} Endereço: ${endereco.value}`, "_blank")

    } else {
        Toastify({
        //Resposta a Não disponiblidade do Restaurante
            text: "OPS, estamos FECHADOS!!!",
            duration: 3000,
            close: true,
            gravity: "top", // `top` or `bottom`
            position: "right", // `left`, `center` or `right`
            stopOnFocus: true, // Prevents dismissing of toast on hover
            style: {
                background: "#ef4444",
            },
        }).showToast();

        if(cart.length === 0) return
        if(endereco.value === "") {
        alerta.style.display="block"
        endereco.style.border="1px solid red"
    }
    }
    cart = []
    mostraItens()
})