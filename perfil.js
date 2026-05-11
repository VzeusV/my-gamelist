async function carregarPerfil(){

  const resposta = await fetch("/games");

  const games = await resposta.json();

  const totalGames = games.length;

  const concluidos = games.filter(
    game => game.status === "Concluído"
  ).length;

  const platinados = games.filter(
    game => game.status === "Platinado"
  ).length;

  const abandonados = games.filter(
    game => game.status === "Abandonado"
  ).length;

  document.getElementById(
    "total-games"
  ).innerText = totalGames;

  document.getElementById(
    "total-concluidos"
  ).innerText = concluidos;

  document.getElementById(
    "total-platinados"
  ).innerText = platinados;

  document.getElementById(
    "total-abandonados"
  ).innerText = abandonados;

}

function editarPerfil(){

  const novoNome = prompt(
    "Seu nome:"
  );

  const novaBio = prompt(
    "Sua bio gamer:"
  );

  if(novoNome){

    document.getElementById(
      "nome-perfil"
    ).innerText = novoNome;

    localStorage.setItem(
      "nomePerfil",
      novoNome
    );

  }

  if(novaBio){

    document.getElementById(
      "bio-perfil"
    ).innerText = novaBio;

    localStorage.setItem(
      "bioPerfil",
      novaBio
    );

  }

}

const nomeSalvo =
localStorage.getItem(
  "nomePerfil"
);

const bioSalva =
localStorage.getItem(
  "bioPerfil"
);

if(nomeSalvo){

  document.getElementById(
    "nome-perfil"
  ).innerText = nomeSalvo;

}

if(bioSalva){

  document.getElementById(
    "bio-perfil"
  ).innerText = bioSalva;

}

function trocarAvatar(){

  const input =
  document.createElement("input");

  input.type = "file";

  input.accept = "image/*";

  input.onchange = () => {

    const arquivo =
    input.files[0];

    const reader =
    new FileReader();

    reader.onload = () => {

      const imagem =
      reader.result;

      document.getElementById(
        "img-avatar"
      ).src = imagem;

      localStorage.setItem(
        "avatarPerfil",
        imagem
      );

    };

    reader.readAsDataURL(
      arquivo
    );

  };

  input.click();

}

function trocarBanner(){

  const input =
  document.createElement("input");

  input.type = "file";

  input.accept = "image/*";

  input.onchange = () => {

    const arquivo =
    input.files[0];

    const reader =
    new FileReader();

    reader.onload = () => {

      const imagem =
      reader.result;

      document.getElementById(
        "img-banner"
      ).src = imagem;

      localStorage.setItem(
        "bannerPerfil",
        imagem
      );

    };

    reader.readAsDataURL(
      arquivo
    );

  };

  input.click();

}

const avatarSalvo =
localStorage.getItem(
  "avatarPerfil"
);

if(avatarSalvo){

  document.getElementById(
    "img-avatar"
  ).src = avatarSalvo;

}

const bannerSalvo =
localStorage.getItem(
  "bannerPerfil"
);

if(bannerSalvo){

  document.getElementById(
    "img-banner"
  ).src = bannerSalvo;

}

carregarPerfil();