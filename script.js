/* ====================================================
   SISTEMA DE PEDIDOS PERSONALIZADO COM PREÇOS INDIVIDUAIS
==================================================== */

/* ----- Função para trocar de aba ----- */
function mostrarAba(id) {
    document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

/* ----- LISTA DE MASSAS COM PREÇOS ----- */
const massas = [
  { nome: "Pan G", preco: 7.50 },
  { nome: "Batata G", preco: 7.50 },
  { nome: "Ladenia G", preco: 7.50 },
  { nome: "Chocolate G", preco: 7.50 }
];

/* ----- LISTA DE INGREDIENTES COM PREÇOS ----- */
const ingredientes = {
  molho: [
    { nome: "Tomate 100g", preco: 4 },
    { nome: "Velouté de Tucupi 100g", preco: 4 },
    { nome: "Brigadeiro 100g", preco: 9.5 },
    { nome: "Geleia de Goiaba 100g", preco: 4 },
    { nome: "Creme de Queijo 100g", preco: 4 }
  ],
  queijo: [
    { nome: "Mussarela 100g", preco: 8 },
    { nome: "Provolone 100g", preco: 12 },
    { nome: "Gorgonzola 100g", preco: 14 },
    { nome: "Catupiry 100g", preco: 10 }
  ],
  proteina: [
    { nome: "Calabresa 100g", preco: 6 },
    { nome: "Frango 100g", preco: 4 },
    { nome: "Pepperoni 100g", preco: 14 },
    { nome: "Carne Moída 100g", preco: 8 }
  ],
  vegetal: [
    { nome: "Tomate 50g", preco: 1 },
    { nome: "Cebola 50g", preco: 1 },
    { nome: "Pimentão 50g", preco: 1 },
    { nome: "Cogumelo 50g", preco: 2 },
    { nome: "Azeitona 50g", preco: 1 },
    { nome: "Palmito 50g", preco: 8 },
    { nome: "Cereja em calda 50g", preco: 2 }
  ],
  erva: [
    { nome: "Orégano 50g", preco: 2 },
    { nome: "Manjericão 50g", preco: 5 },
    { nome: "Jambú 50g", preco: 10 }
  ],
  bebida: [
    { nome: "Coca-Cola 1L", preco: 13 },
    { nome: "Coca-Cola Zero 1L", preco: 13 },
    { nome: "Guaraná 1L", preco: 13 },
    { nome: "Fanta Laranja Lata", preco: 6 },
    { nome: "Fanta Uva Lata", preco: 6 }
  ]
};

/* ----- VARIÁVEIS GLOBAIS ----- */
let total = 0;
let contadorIngredientes = {};
let massaEscolhida = null;

/* ----- EXIBE AS MASSAS ----- */
const massaContainer = document.getElementById("opcoes-massa");
massas.forEach(m => {
  const div = document.createElement("div");
  div.classList.add("opcao");
  div.innerHTML = `
    <img src="imagens/${m.nome.toLowerCase()}.jpg" alt="${m.nome}">
    <p>${m.nome}</p>
    <small>R$ ${m.preco.toFixed(2)}</small>
  `;
  div.onclick = () => escolherMassa(m);
  massaContainer.appendChild(div);
});

/* ----- Escolher Massa ----- */
function escolherMassa(massa) {
  massaEscolhida = massa;
  total += massa.preco;
  document.getElementById("massa").classList.add("hidden");
  document.getElementById("ingredientes").classList.remove("hidden");
  mostrarIngredientes();
}

/* ----- Mostrar Ingredientes ----- */
function mostrarIngredientes() {
  const container = document.getElementById("opcoes");
  for (const categoria in ingredientes) {
    const titulo = document.createElement("h3");
    titulo.innerText = categoria.toUpperCase();
    container.appendChild(titulo);

    const grid = document.createElement("div");
    grid.classList.add("opcoes");

    ingredientes[categoria].forEach(item => {
      contadorIngredientes[item.nome] = 0;

      const div = document.createElement("div");
      div.classList.add("opcao");
      div.innerHTML = `
        <img src="imagens/${item.nome.toLowerCase()}.jpg" alt="${item.nome}">
        <p>${item.nome}</p>
        <small>R$ ${item.preco.toFixed(2)}</small>
        <div class="contador">
          <button onclick="removerIngrediente('${categoria}','${item.nome}',${item.preco})">-</button>
          <span id="count-${item.nome}">0</span>
          <button onclick="adicionarIngrediente('${categoria}','${item.nome}',${item.preco})">+</button>
        </div>
      `;
      grid.appendChild(div);
    });
    container.appendChild(grid);
  }
}

/* ----- Adicionar / Remover Ingrediente ----- */
function adicionarIngrediente(categoria, nome, preco) {
  contadorIngredientes[nome]++;
  total += preco;
  document.getElementById(`count-${nome}`).textContent = contadorIngredientes[nome];
  document.getElementById("total").innerText = total.toFixed(2);
}

function removerIngrediente(categoria, nome, preco) {
  if (contadorIngredientes[nome] > 0) {
    contadorIngredientes[nome]--;
    total -= preco;
    document.getElementById(`count-${nome}`).textContent = contadorIngredientes[nome];
    document.getElementById("total").innerText = total.toFixed(2);
  }
}

/* ----- Mostrar Resumo do Pedido ----- */
function finalizarPedido() {
  const nome = document.getElementById("nome").value || "Não informado";
  const endereco = document.getElementById("endereco").value || "Não informado";
  const obs = document.getElementById("obs").value || "Nenhuma observação";

  let resumo = `🍕 *Monta Tu! Pizzaria*\n\n`;

  resumo += `🫓 *Massa:* ${massaEscolhida.nome} - R$ ${massaEscolhida.preco.toFixed(2)}\n\n`;
  resumo += `🧀 *Ingredientes:*\n`;

  for (const item in contadorIngredientes) {
    if (contadorIngredientes[item] > 0) {
      resumo += `- ${item}: ${contadorIngredientes[item]}x\n`;
    }
  }

  resumo += `\n💰 *Total:* R$ ${total.toFixed(2)}\n`;
  resumo += `📋 *Observações:* ${obs}\n`;
  resumo += `👤 *Cliente:* ${nome}\n`;
  resumo += `🏠 *Endereço:* ${endereco}\n`;

  document.getElementById("resumoTexto").innerText = resumo;
  document.getElementById("resumoPedido").classList.remove("hidden");
}

/* ----- Enviar WhatsApp ----- */
function enviarWhatsApp() {
  const mensagem = document.getElementById("resumoTexto").innerText;
  const numero = "5591988120381"; // altere para seu número real
  const link = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
  window.open(link, "_blank");
}

