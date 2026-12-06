
import promptSync from "prompt-sync";
import * as resenhasService from "./resenhas.service";

const prompt = promptSync();

// Exibe mensagens de erro
function exibirErro(erro: unknown): void {
  if (erro instanceof Error) {
    console.log(`\nErro: ${erro.message}`);
  } else {
    console.log("\nOcorreu um erro inesperado.");
  }
}

// Cadastrar uma resenha
export async function cadastrarResenha(): Promise<void> {
  console.log("\n===== CADASTRAR RESENHA =====");

  const userId = Number(prompt("ID do usuário: "));
  const leituraId = Number(prompt("ID da leitura: "));
  const avaliacao = Number(prompt("Avaliação (1 a 5): "));
  const comentario = prompt("Comentário (opcional): ");

  try {
    const resenha = await resenhasService.create(userId, {
      leituraId,
      avaliacao,
      comentario
    });

    console.log("\nResenha cadastrada com sucesso!");
    console.log(`ID da resenha: ${resenha.id}`);
    console.log(`Livro: ${resenha.titulo ?? "Não informado"}`);
    console.log(`Avaliação: ${resenha.avaliacao}/5`);
    console.log(`Comentário: ${resenha.comentario ?? "Sem comentário"}`);
  } catch (erro) {
    exibirErro(erro);
  }
}

// Listar resenhas de um usuário
export async function listarResenhas(): Promise<void> {
  console.log("\n===== LISTAR RESENHAS =====");

  const userId = Number(prompt("ID do usuário: "));
  const filtro = prompt(
    "Filtrar por avaliação (1 a 5) ou deixe vazio para listar todas: "
  );

  const avaliacao = filtro.trim() === "" ? undefined : Number(filtro);

  try {
    const resenhas = await resenhasService.listUserResenhas(
      userId,
      avaliacao
    );

    if (resenhas.length === 0) {
      console.log("\nNenhuma resenha encontrada.");
      return;
    }

    for (const resenha of resenhas) {
      console.log("\n-------------------------");
      console.log(`ID da resenha: ${resenha.id}`);
      console.log(`Livro: ${resenha.titulo ?? "Não informado"}`);
      console.log(`Autor: ${resenha.autor ?? "Não informado"}`);
      console.log(`Avaliação: ${resenha.avaliacao}/5`);
      console.log(`Comentário: ${resenha.comentario ?? "Sem comentário"}`);
      console.log(`Data: ${resenha.createdAt}`);
    }

    console.log("\n-------------------------");
  } catch (erro) {
    exibirErro(erro);
  }
}

// Consultar uma resenha pelo ID
export async function consultarResenha(): Promise<void> {
  console.log("\n===== CONSULTAR RESENHA =====");

  const id = Number(prompt("ID da resenha: "));
  const userId = Number(prompt("ID do usuário: "));

  try {
    const resenha = await resenhasService.getResenhaById(id, userId);

    console.log("\n===== DADOS DA RESENHA =====");
    console.log(`ID da resenha: ${resenha.id}`);
    console.log(`ID da leitura: ${resenha.leituraId}`);
    console.log(`Livro: ${resenha.titulo ?? "Não informado"}`);
    console.log(`Autor: ${resenha.autor ?? "Não informado"}`);
    console.log(`Avaliação: ${resenha.avaliacao}/5`);
    console.log(`Comentário: ${resenha.comentario ?? "Sem comentário"}`);
    console.log(`Data: ${resenha.createdAt}`);
  } catch (erro) {
    exibirErro(erro);
  }
}

// Atualizar uma resenha
export async function atualizarResenha(): Promise<void> {
  console.log("\n===== ATUALIZAR RESENHA =====");

  const id = Number(prompt("ID da resenha: "));
  const userId = Number(prompt("ID do usuário: "));
  const avaliacao = Number(prompt("Nova avaliação (1 a 5): "));
  const comentarioInformado = prompt(
    "Novo comentário (vazio para manter ou digite LIMPAR para apagar): "
  );

  let comentario: string | null | undefined;

  if (comentarioInformado.trim() === "") {
    comentario = undefined;
  } else if (comentarioInformado.trim().toUpperCase() === "LIMPAR") {
    comentario = null;
  } else {
    comentario = comentarioInformado;
  }

  try {
    const resenha = await resenhasService.update(id, userId, {
      avaliacao,
      comentario
    });

    console.log("\nResenha atualizada com sucesso!");
    console.log(`ID da resenha: ${resenha.id}`);
    console.log(`Livro: ${resenha.titulo ?? "Não informado"}`);
    console.log(`Avaliação: ${resenha.avaliacao}/5`);
    console.log(`Comentário: ${resenha.comentario ?? "Sem comentário"}`);
  } catch (erro) {
    exibirErro(erro);
  }
}

// Excluir uma resenha
export async function excluirResenha(): Promise<void> {
  console.log("\n===== EXCLUIR RESENHA =====");

  const id = Number(prompt("ID da resenha: "));
  const userId = Number(prompt("ID do usuário: "));

  const confirmacao = prompt(
    "Tem certeza que deseja excluir esta resenha? (sim/não): "
  );

  if (confirmacao.toLowerCase() !== "sim") {
    console.log("\nExclusão cancelada.");
    return;
  }

  try {
    await resenhasService.remove(id, userId);
    console.log("\nResenha excluída com sucesso!");
  } catch (erro) {
    exibirErro(erro);
  }
}
