
import { pool } from "./db";

async function testarConexao(): Promise<void> {
  try {
    const resultado = await pool.query("SELECT NOW()");

    console.log("Conexão com o Supabase realizada com sucesso!");
    console.log("Data e hora do banco:", resultado.rows[0].now);
  } catch (erro) {
    console.log("Erro ao conectar com o banco de dados:", erro);
  } finally {
    await pool.end();
  }
}

testarConexao();
