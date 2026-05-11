async function adicionarGame(){

  const nome =
  document.getElementById("nome").value;

  const plataforma =
  document.getElementById("plataforma").value;

  const status =
  document.getElementById("status").value;

  const capa =
  document.getElementById("capa").files[0];

  if(!capa){

    alert("Escolha uma imagem");

    return;

  }

  const formData =
  new FormData();

  formData.append(
    "capa",
    capa
  );

  const resposta =
  await fetch("/upload", {

    method:"POST",
    body:formData

  });

  const dados =
  await resposta.json();

  const id = Date.now();

  await fetch("/games", {

    method:"POST",

    headers:{
      "Content-Type":"application/json"
    },

    body:JSON.stringify({

      id,
      nome,
      plataforma,
      status,
      imagem:dados.imagem

    })

  });

  carregarGames();

  fecharModal();

}

async function excluirGame(botao){

  const confirmar = confirm(
    "Deseja realmente excluir este game?"
  );

  if(!confirmar){
    return;
  }

  const card =
  botao.closest(".card");

  const id =
  card.dataset.id;

  await fetch(`/games/${id}`, {

    method:"DELETE"

  });

  carregarGames();

}

function editarGame(botao){

  const card =
  botao.closest(".card");

  const titulo =
  card.querySelector(".titulo");

  const plataforma =
  card.querySelector(".plataforma");

  const novoTitulo = prompt(
    "Novo nome:",
    titulo.innerText
  );

  const novaPlataforma = prompt(
    "Nova plataforma:",
    plataforma.innerText
  );

  if(novoTitulo){

    titulo.innerText =
    novoTitulo;

  }

  if(novaPlataforma){

    plataforma.innerText =
    novaPlataforma;

  }

}

async function carregarGames(){

  const resposta =
  await fetch("/games");

  const games =
  await resposta.json();

  const filtroPlataforma =
  document.getElementById(
    "filtro-plataforma"
  ).value;

  const filtroStatus =
  document.getElementById(
    "filtro-status"
  ).value;

  const pesquisa =
  document.getElementById(
    "pesquisa"
  ).value.toLowerCase();

  const lista =
  document.getElementById(
    "lista-games"
  );

  lista.innerHTML = "";

  games

  .sort((a, b) =>
    a.nome.localeCompare(b.nome)
  )

  .filter(game => {

    const plataformaOk =

      !filtroPlataforma ||

      game.plataforma ===
      filtroPlataforma;

    const statusOk =

      !filtroStatus ||

      game.status ===
      filtroStatus;

    const pesquisaOk =

      game.nome
      .toLowerCase()
      .includes(pesquisa);

    return (

      plataformaOk &&
      statusOk &&
      pesquisaOk

    );

  })

  .forEach(game => {

    let classeStatus =
    "progresso";

    if(game.status === "Concluído"){
      classeStatus =
      "concluido";
    }

    if(game.status === "Platinado"){
      classeStatus =
      "platinado";
    }

    if(game.status === "Abandonado"){
      classeStatus =
      "abandonado";
    }

    const card =
    document.createElement("div");

    card.classList.add("card");

    card.dataset.id =
    game.id;

    card.innerHTML = `
    
      <img src="${game.imagem}">

      <div class="info">

        <h2 class="titulo">
          ${game.nome}
        </h2>

        <p class="plataforma">
          ${game.plataforma}
        </p>

        <span class="status ${classeStatus}">
          ${game.status}
        </span>

        <div class="acoes">

          <button
          class="btn-editar"
          onclick="editarGame(this)">

            <i class="fa-solid fa-pen"></i>

          </button>

          <button
          class="btn-excluir"
          onclick="excluirGame(this)">

            <i class="fa-solid fa-trash"></i>

          </button>

        </div>

      </div>

    `;

    lista.appendChild(card);

  });

}

function abrirModal(){

  document.getElementById(
    "modal"
  ).style.display = "flex";

}

function fecharModal(){

  document.getElementById(
    "modal"
  ).style.display = "none";

}

carregarGames();