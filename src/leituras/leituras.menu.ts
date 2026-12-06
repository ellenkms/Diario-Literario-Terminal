
import promptSync from "prompt-sync";
import * as leiturasService from "./leituras.service";

const prompt = promptSync();

// Adicionar livro à lista de leituras
export async function adicionarLeitura(): Promise<void> {
  console.log("\n===== ADICIONAR LIVRO ÀS LEITURAS =====");

  const userId = Number(prompt("ID do usuário: "));
  const livroId = Number(prompt("ID do livro: "));

  const status = prompt(
    "Status (QUERO_LER, LENDO, LIDO ou ABANDONADO): "
  ).toUpperCase();

  try {
    const leitura = await leiturasService.addLivroParaLeitura(
      userId,
      livroId,
      status
    );

    console.log("\nLivro adicionado à lista de leituras com sucesso!");
    console.log(`ID da leitura: ${leitura.id}`);
    console.log(`ID do livro: ${leitura.livro_id}`);
    console.log(`Status: ${leitura.status}`);
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao adicionar leitura: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}

// Listar leituras de um usuário
export async function listarLeituras(): Promise<void> {
  console.log("\n===== LISTA DE LEITURAS =====");

  const userId = Number(prompt("ID do usuário: "));

  const filtro = prompt(
    "Deseja filtrar por status? (deixe vazio para listar todas): "
  ).toUpperCase();

  const status = filtro === "" ? undefined : filtro;

  try {
    const leituras = await leiturasService.listUserLeituras(
      userId,
      status
    );

    if (leituras.length === 0) {
      console.log("\nNenhuma leitura encontrada.");
      return;
    }

    for (const leitura of leituras) {
      console.log("\n-------------------------");
      console.log(`ID da leitura: ${leitura.id}`);
      console.log(`Livro: ${leitura.titulo}`);
      console.log(`Autor: ${leitura.autor}`);
      console.log(`Páginas lidas: ${leitura.paginasLidas}/${leitura.totalPaginas}`);
      console.log(`Progresso: ${leitura.porcentagem}%`);
      console.log(`Status: ${leitura.status}`);
      console.log(`Data de início: ${leitura.dataInicio ?? "Não iniciada"}`);
      console.log(`Data de conclusão: ${leitura.dataFim ?? "Não concluída"}`);
    }

    console.log("\n-------------------------");
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao listar leituras: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}

// Consultar uma leitura pelo ID
export async function consultarLeitura(): Promise<void> {
  console.log("\n===== CONSULTAR LEITURA =====");

  const id = Number(prompt("ID da leitura: "));
  const userId = Number(prompt("ID do usuário: "));

  try {
    const leitura = await leiturasService.getLeituraById(id, userId);

    console.log("\n===== DADOS DA LEITURA =====");
    console.log(`ID da leitura: ${leitura.id}`);
    console.log(`Livro: ${leitura.titulo}`);
    console.log(`Autor: ${leitura.autor}`);
    console.log(`Total de páginas: ${leitura.totalPaginas}`);
    console.log(`Páginas lidas: ${leitura.paginasLidas}`);
    console.log(`Progresso: ${leitura.porcentagem}%`);
    console.log(`Status: ${leitura.status}`);
    console.log(`Data de início: ${leitura.dataInicio ?? "Não iniciada"}`);
    console.log(`Data de conclusão: ${leitura.dataFim ?? "Não concluída"}`);
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao consultar leitura: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}

// Atualizar o progresso de leitura
export async function atualizarProgresso(): Promise<void> {
  console.log("\n===== ATUALIZAR PROGRESSO =====");

  const id = Number(prompt("ID da leitura: "));
  const userId = Number(prompt("ID do usuário: "));
  const paginasLidas = Number(prompt("Quantidade de páginas lidas: "));

  try {
    const leitura = await leiturasService.updateProgress(
        id,
        userId,
        paginasLidas
    );

    if (!leitura) {
        console.log("\nNão foi possível atualizar o progresso.");
        return;
    }

    console.log("\nProgresso atualizado com sucesso!");
    console.log(`Páginas lidas: ${leitura.paginas_lidas}`);
    console.log(`Novo status: ${leitura.status}`);
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao atualizar progresso: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}

// Remover uma leitura da lista do usuário
export async function removerLeitura(): Promise<void> {
  console.log("\n===== REMOVER LEITURA =====");

  const id = Number(prompt("ID da leitura: "));
  const userId = Number(prompt("ID do usuário: "));

  const confirmacao = prompt(
    "Tem certeza que deseja remover esta leitura? (sim/não): "
  );

  if (confirmacao.toLowerCase() !== "sim") {
    console.log("\nRemoção cancelada.");
    return;
  }

  try {
    await leiturasService.removeLeitura(id, userId);

    console.log("\nLeitura removida com sucesso!");
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro ao remover leitura: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}