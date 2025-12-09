const produtos = [
  { id: 1, nome: "Hambúrguer", preco: 25.9, categoria: "lanche" },
  { id: 2, nome: "Refrigerante", preco: 8.5, categoria: "bebida" },
  { id: 3, nome: "Batata Frita", preco: 15.0, categoria: "acompanhamento" },
  { id: 4, nome: "Suco Natural", preco: 12.0, categoria: "bebida" },
];

function mostrarProdutos(lista) {
  const container = document.getElementById("produtos");

  const html = lista
    .map(
      (produto) => `
                <div class="produto" data-categoria="${produto.categoria}">
                    <h3>${produto.nome}</h3>
                    <p>R$ ${produto.preco.toFixed(2)}</p>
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
  // FILTER: Apenas produtos com preço < 20
  const baratos = produtos.filter((p) => p.preco < 20);
  mostrarProdutos(baratos);
}

function mostrarBebidas() {
  // FILTER: Apenas produtos da categoria "bebida"
  const bebidas = produtos.filter((p) => p.categoria === "bebida");
  mostrarProdutos(bebidas);
}


// Mostrar todos ao carregar
mostrarTodos();
