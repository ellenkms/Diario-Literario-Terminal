
export interface AppConfig {
  databaseUrl: string;
}

export function loadConfig(): AppConfig {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error(
      "Falha na inicialização: DATABASE_URL não está definida no .env"
    );
  }

  return {
    databaseUrl,
  };
}
