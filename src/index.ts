
import promptSync from "prompt-sync";
import * as livrosMenu from "./livros/livros.menu";
import * as generosMenu from "./generos/generos.menu";
import * as leiturasMenu from "./leituras/leituras.menu";
import * as resenhasMenu from "./resenhas/resenhas.menu";
import * as usersMenu from "./users/users.menu";

const prompt = promptSync();

function exibirMenu(): void {
  console.log("\n===== DIÁRIO LITERÁRIO =====");
  console.log("1 - Gerenciar livros");
  console.log("2 - Gerenciar gêneros");
  console.log("3 - Gerenciar leituras");
  console.log("4 - Gerenciar resenhas");
  console.log("5 - Gerenciar usuários");
  console.log("0 - Sair");
}

async function iniciarAplicacao(): Promise<void> {
  let opcao: string;

  do {
    exibirMenu();

    opcao = prompt("Escolha uma opção: ");

    switch (opcao) {
      case "1":
        let opcaoLivros: string;

        do {
          console.log("\n===== GERENCIAR LIVROS =====");
          console.log("1 - Cadastrar livro");
          console.log("2 - Listar livros");
          console.log("3 - Consultar livro por ID");
          console.log("4 - Atualizar livro");
          console.log("5 - Atualizar capa do livro");
          console.log("6 - Excluir livro");
          console.log("0 - Voltar ao menu principal");

          opcaoLivros = prompt("Escolha uma opção: ");

          switch (opcaoLivros) {
            case "1":
              await livrosMenu.cadastrarLivro();
              break;
            case "2":
              await livrosMenu.listarLivros();
              break;
            case "3":
              await livrosMenu.consultarLivro();
              break;
            case "4":
              await livrosMenu.atualizarLivro();
              break;
            case "5":
              await livrosMenu.atualizarCapaLivro();
              break;
            case "6":
              await livrosMenu.excluirLivro();
              break;
            case "0":
              console.log("\nVoltando ao menu principal...");
              break;
            default:
              console.log("\nOpção inválida! Tente novamente.");
          }
        } while (opcaoLivros !== "0");
        break;

      case "2":
        let opcaoGeneros: string;

        do {
          console.log("\n===== GERENCIAR GÊNEROS =====");
          console.log("1 - Cadastrar gênero");
          console.log("2 - Listar gêneros");
          console.log("3 - Consultar gênero por ID");
          console.log("4 - Atualizar gênero");
          console.log("5 - Excluir gênero");
          console.log("0 - Voltar ao menu principal");

          opcaoGeneros = prompt("Escolha uma opção: ");

          switch (opcaoGeneros) {
            case "1":
              await generosMenu.cadastrarGenero();
              break;
            case "2":
              await generosMenu.listarGeneros();
              break;
            case "3":
              await generosMenu.consultarGenero();
              break;
            case "4":
              await generosMenu.atualizarGenero();
              break;
            case "5":
              await generosMenu.excluirGenero();
              break;
            case "0":
              console.log("\nVoltando ao menu principal...");
              break;
            default:
              console.log("\nOpção inválida! Tente novamente.");
          }
        } while (opcaoGeneros !== "0");
        break;

      case "3":
        let opcaoLeituras: string;

        do {
          console.log("\n===== GERENCIAR LEITURAS =====");
          console.log("1 - Adicionar livro às leituras");
          console.log("2 - Listar leituras");
          console.log("3 - Consultar leitura por ID");
          console.log("4 - Atualizar progresso");
          console.log("5 - Remover leitura");
          console.log("0 - Voltar ao menu principal");

          opcaoLeituras = prompt("Escolha uma opção: ");

          switch (opcaoLeituras) {
            case "1":
              await leiturasMenu.adicionarLeitura();
              break;
            case "2":
              await leiturasMenu.listarLeituras();
              break;
            case "3":
              await leiturasMenu.consultarLeitura();
              break;
            case "4":
              await leiturasMenu.atualizarProgresso();
              break;
            case "5":
              await leiturasMenu.removerLeitura();
              break;
            case "0":
              console.log("\nVoltando ao menu principal...");
              break;
            default:
              console.log("\nOpção inválida! Tente novamente.");
          }
        } while (opcaoLeituras !== "0");
        break;

      case "4":
        let opcaoResenhas: string;

        do {
          console.log("\n===== GERENCIAR RESENHAS =====");
          console.log("1 - Cadastrar resenha");
          console.log("2 - Listar resenhas");
          console.log("3 - Consultar resenha por ID");
          console.log("4 - Atualizar resenha");
          console.log("5 - Excluir resenha");
          console.log("0 - Voltar ao menu principal");

          opcaoResenhas = prompt("Escolha uma opção: ");

          switch (opcaoResenhas) {
            case "1":
              await resenhasMenu.cadastrarResenha();
              break;
            case "2":
              await resenhasMenu.listarResenhas();
              break;
            case "3":
              await resenhasMenu.consultarResenha();
              break;
            case "4":
              await resenhasMenu.atualizarResenha();
              break;
            case "5":
              await resenhasMenu.excluirResenha();
              break;
            case "0":
              console.log("\nVoltando ao menu principal...");
              break;
            default:
              console.log("\nOpção inválida! Tente novamente.");
          }
        } while (opcaoResenhas !== "0");
        break;

      case "5":
        let opcaoUsuarios: string;

        do {
          console.log("\n===== GERENCIAR USUÁRIOS =====");
          console.log("1 - Cadastrar usuário");
          console.log("2 - Consultar perfil");
          console.log("0 - Voltar ao menu principal");

          opcaoUsuarios = prompt("Escolha uma opção: ");

          switch (opcaoUsuarios) {
            case "1":
              await usersMenu.cadastrarUsuario();
              break;
            case "2":
              await usersMenu.consultarPerfil();
              break;
            case "0":
              console.log("\nVoltando ao menu principal...");
              break;
            default:
              console.log("\nOpção inválida! Tente novamente.");
          }
        } while (opcaoUsuarios !== "0");
        break;

      case "0":
        console.log("\nEncerrando o Diário Literário...");
        break;

      default:
        console.log("\nOpção inválida! Tente novamente.");
    }
  } while (opcao !== "0");
}

iniciarAplicacao();
