
import promptSync from "prompt-sync";
import * as usersService from "./users.service";

const prompt = promptSync();

// Cadastrar usuário
export async function cadastrarUsuario(): Promise<void> {
  console.log("\n===== CADASTRAR USUÁRIO =====");

  const name = prompt("Nome: ");
  const email = prompt("E-mail: ");
  const password = prompt("Senha: ");

  try {
    const usuario = await usersService.register({
      name,
      email,
      password
    });

    console.log("\nUsuário cadastrado com sucesso!");
    console.log(`ID: ${usuario.id}`);
    console.log(`Nome: ${usuario.name}`);
    console.log(`E-mail: ${usuario.email}`);
    console.log(`Data de cadastro: ${usuario.createdAt}`);
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}

// Consultar perfil do usuário
export async function consultarPerfil(): Promise<void> {
  console.log("\n===== CONSULTAR PERFIL =====");

  const userId = Number(prompt("ID do usuário: "));

  if (!Number.isInteger(userId) || userId <= 0) {
    console.log("\nInforme um ID válido.");
    return;
  }

  try {
    const usuario = await usersService.getProfile(userId);

    console.log("\n===== DADOS DO USUÁRIO =====");
    console.log(`ID: ${usuario.id}`);
    console.log(`Nome: ${usuario.name}`);
    console.log(`E-mail: ${usuario.email}`);
    console.log(`Data de cadastro: ${usuario.createdAt}`);
  } catch (erro) {
    if (erro instanceof Error) {
      console.log(`\nErro: ${erro.message}`);
    } else {
      console.log("\nOcorreu um erro inesperado.");
    }
  }
}
