import dotenv from "dotenv";

dotenv.config({ quiet: true });

class AppConfig {
    public readonly isDevelopment = process.env.ENVIRONMENT === "development";
    public readonly isProduction = process.env.ENVIRONMENT === "production";
    public readonly port = Number(process.env.PORT) || 4000;
    public readonly corsOrigin = process.env.CORS_ORIGIN || "http://localhost:5173";
    public readonly mysqlHost = process.env.MYSQL_HOST;
    public readonly mysqlUser = process.env.MYSQL_USER;
    public readonly mysqlPassword = process.env.MYSQL_PASSWORD;
    public readonly mysqlDatabase = process.env.MYSQL_DATABASE;
    public readonly anthropicApiKey = process.env.ANTHROPIC_API_KEY || "";
    public readonly mySqlDatabase = "style_agent_db";
    public readonly mysqlPort = Number(process.env.MYSQL_PORT) || 3306;
    public readonly mysqlSsl = process.env.MYSQL_SSL === "true";
}

export const appConfig = new AppConfig();
