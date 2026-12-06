import promptSync from "prompt-sync";
import * as livrosService from "./livros.service";

const prompt = promptSync();

export async function cadastrarLivro(): Promise<void> {
  console.log("\n===== CADASTRAR LIVRO =====");

  const titulo = prompt("Título do livro: ");
  const autor = prompt("Autor: ");
  const totalPaginas = Number(prompt("Total de páginas: "));

  const generoIdDigitado = prompt("ID do gênero (ou deixe vazio): ");
  const generoId = generoIdDigitado === "" ? null : Number(generoIdDigitado);

  const capaUrl = prompt("URL da capa (ou deixe vazio): ");

  try {
    const livro = await livrosService.create({
      titulo,
      autor,
      totalPaginas,
      generoId,
      capaUrl: capaUrl === "" ? null : capaUrl,
    });

    console.log("\nLivro cadastrado com sucesso!");
    console.log(`ID: ${livro.id}`);
    console.log(`Título: ${livro.titulo}`);
    console.log(`Autor: ${livro.autor}`);
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao cadastrar livro: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}

export async function listarLivros(): Promise<void> {
  console.log("\n===== LISTA DE LIVROS =====");

  try {
    const livros = await livrosService.listAll();

    if (livros.length === 0) {
      console.log("\nNenhum livro cadastrado.");
      return;
    }

    for (const livro of livros) {
      console.log("\n-------------------------");
      console.log(`ID: ${livro.id}`);
      console.log(`Título: ${livro.titulo}`);
      console.log(`Autor: ${livro.autor}`);
      console.log(`Páginas: ${livro.total_paginas}`);
      console.log(`Gênero: ${livro.genero_nome ?? "Não informado"}`);
    }

    console.log("\n-------------------------");
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao listar livros: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}

export async function consultarLivro(): Promise<void> {
  console.log("\n===== CONSULTAR LIVRO =====");

  const id = Number(prompt("Digite o ID do livro: "));

  try {
    const livro = await livrosService.getById(id);

    console.log("\n===== DADOS DO LIVRO =====");
    console.log(`ID: ${livro.id}`);
    console.log(`Título: ${livro.titulo}`);
    console.log(`Autor: ${livro.autor}`);
    console.log(`Páginas: ${livro.total_paginas}`);
    console.log(`Gênero: ${livro.genero_nome ?? "Não informado"}`);
    console.log(`Capa: ${livro.capa_url ?? "Não informada"}`);
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao consultar livro: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}

export async function atualizarLivro(): Promise<void> {
  console.log("\n===== ATUALIZAR LIVRO =====");

  const id = Number(prompt("Digite o ID do livro que deseja atualizar: "));

  const titulo = prompt("Novo título: ");
  const autor = prompt("Novo autor: ");
  const totalPaginas = Number(prompt("Novo total de páginas: "));

  const generoIdDigitado = prompt("Novo ID do gênero (ou deixe vazio): ");
  const generoId = generoIdDigitado === "" ? null : Number(generoIdDigitado);

  try {
    const livro = await livrosService.update(id, {
      titulo,
      autor,
      totalPaginas,
      generoId,
    });

    console.log("\nLivro atualizado com sucesso!");
    console.log(`ID: ${livro.id}`);
    console.log(`Título: ${livro.titulo}`);
    console.log(`Autor: ${livro.autor}`);
    console.log(`Páginas: ${livro.total_paginas}`);
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao atualizar livro: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}

export async function atualizarCapaLivro(): Promise<void> {
  console.log("\n===== ATUALIZAR CAPA DO LIVRO =====");

  const id = Number(prompt("Digite o ID do livro: "));
  const capaUrl = prompt("Digite a URL da nova capa: ");

  try {
    const livro = await livrosService.updateCapa(id, capaUrl);

    console.log("\nCapa atualizada com sucesso!");
    console.log(`Livro: ${livro.titulo}`);
    console.log(`Nova capa: ${livro.capa_url}`);
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao atualizar capa: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}

export async function excluirLivro(): Promise<void> {
  console.log("\n===== EXCLUIR LIVRO =====");

  const id = Number(prompt("Digite o ID do livro que deseja excluir: "));

  const confirmacao = prompt("Tem certeza que deseja excluir este livro? (sim/não): ");

  if (confirmacao.toLowerCase() !== "sim") {
    console.log("\nExclusão cancelada.");
    return;
  }

  try {
    await livrosService.remove(id);

    console.log("\nLivro excluído com sucesso!");
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao excluir livro: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}