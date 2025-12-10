const produtos = [
  { id: 1, nome: "Hamburguer", preco: 25.9, categoria: "Lanche" },
  { id: 2, nome: "Refrigerante", preco: 8.5, categoria: "Bebida" },
  { id: 3, nome: "Batata Frita", preco: 12.0, categoria: "Acompanhamento" },
  { id: 4, nome: "suco", preco: 10.0, categoria: "bebida" },
];

function mostrarProdutos(lista) {
  const container = document.getElementById("produtos");

  const html = lista
    .map(
      (produto) =>
        `<div class="produto" data-categoria="${produto.categoria}">
    <h3>${produto.nome}</h3>
    <p> R${produto.preco.toFixed(2)}</p>
    <p><small>${produto.categoria}</small></p>
</div>
    `
    )
    .join("");

  container.innerHTML = html;
}

function mostrarTodos() {
  mostrarProdutos(produtos);
}

function mostrarBaratos() {
  const baratos = produtos.filter((p) => p.preco < 20);
  mostrarProdutos(baratos);
}

function mostrarBebidas() {
  const bebidas = produtos.filter((p) => p.categoria === "bebida");
  mostrarProdutos(bebidas);
}

mostrarTodos();
