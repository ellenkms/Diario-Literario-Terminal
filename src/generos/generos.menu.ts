import promptSync from "prompt-sync";
import * as generosService from "./generos.service";

const prompt = promptSync();

export async function cadastrarGenero(): Promise<void> {
  console.log("\n===== CADASTRAR GÊNERO =====");

  const nome = prompt("Nome do gênero: ");

  try {
    const genero = await generosService.create({ nome });

    console.log("\nGênero cadastrado com sucesso!");
    console.log(`ID: ${genero.id}`);
    console.log(`Nome: ${genero.nome}`);
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao cadastrar gênero: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}

export async function listarGeneros(): Promise<void> {
  console.log("\n===== LISTA DE GÊNEROS =====");

  try {
    const generos = await generosService.listAll();

    if (generos.length === 0) {
      console.log("\nNenhum gênero cadastrado.");
      return;
    }

    for (const genero of generos) {
      console.log("\n-------------------------");
      console.log(`ID: ${genero.id}`);
      console.log(`Nome: ${genero.nome}`);
    }

    console.log("\n-------------------------");
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao listar gêneros: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}

export async function consultarGenero(): Promise<void> {
  console.log("\n===== CONSULTAR GÊNERO =====");

  const id = Number(prompt("Digite o ID do gênero: "));

  try {
    const genero = await generosService.getById(id);

    console.log("\n===== DADOS DO GÊNERO =====");
    console.log(`ID: ${genero.id}`);
    console.log(`Nome: ${genero.nome}`);
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao consultar gênero: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}

export async function atualizarGenero(): Promise<void> {
  console.log("\n===== ATUALIZAR GÊNERO =====");

  const id = Number(prompt("Digite o ID do gênero que deseja atualizar: "));
  const nome = prompt("Digite o novo nome: ");

  try {
    const genero = await generosService.update(id, { nome });

    if (!genero) {
        console.log("\nNão foi possível atualizar o gênero.");
        return;
    }

    console.log("\nGênero atualizado com sucesso!");
    console.log(`ID: ${genero.id}`);
    console.log(`Novo nome: ${genero.nome}`);
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao atualizar gênero: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}

export async function excluirGenero(): Promise<void> {
  console.log("\n===== EXCLUIR GÊNERO =====");

  const id = Number(prompt("Digite o ID do gênero que deseja excluir: "));

  const confirmacao = prompt("Tem certeza que deseja excluir este gênero? (sim/não): ");

  if (confirmacao.toLowerCase() !== "sim") {
    console.log("\nExclusão cancelada.");
    return;
  }

  try {
    await generosService.remove(id);

    console.log("\nGênero excluído com sucesso!");
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao excluir gênero: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}