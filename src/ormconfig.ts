import { DataSource } from "typeorm";
import { config } from "dotenv";

config();

export default new DataSource({
    type: 'mssql',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '1433') || 1433,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    entities: [__dirname + `/**/*.entity.{.ts,.js}`],
    synchronize: false,
    migrations: [__dirname + `/migrations/**/*{.ts,.js}`],
    options: {
        encrypt: true,
        trustServerCertificate: true
    }
});