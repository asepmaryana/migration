import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateUser1767226066157 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'users',
                columns: [
                    {
                        name: 'id',
                        type: 'uniqueidentifier',
                        isPrimary: true,
                        default: 'NEWID()'
                    },
                    {
                        name: 'firstName',
                        type: 'nvarchar(100)',
                        isNullable: false,
                    },
                    {
                        name: 'lastName',
                        type: 'nvarchar(100)',
                        isNullable: false,
                    },
                    {
                        name: 'email',
                        type: 'nvarchar(255)',
                        isNullable: false,
                        isUnique: true
                    },
                    {
                        name: 'isActive',
                        type: 'bit',
                        default: 1
                    },
                    {
                        name: 'createdAt',
                        type: 'datetime2',
                        default: 'GETDATE()'
                    },
                    {
                        name: 'updatedAt',
                        type: 'datetime2',
                        isNullable: true
                    }
                ]
            }),
            true
        );

        // create index on email
        await queryRunner.query(`CREATE INDEX IDX_users_email ON users (email)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable(`users`);
    }

}
