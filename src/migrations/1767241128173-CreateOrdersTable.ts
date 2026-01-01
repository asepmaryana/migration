import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateOrdersTable1767241128173 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'orders',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'userId',
                        type: 'uniqueidentifier',
                        isNullable: true
                    },
                    {
                        name: 'orderNumber',
                        type: 'nvarchar(50)',
                        isNullable: false,
                        isUnique: true
                    },
                    {
                        name: 'totalAmount',
                        type: 'decimal(10,2)',
                        isNullable: true,
                        default: 0
                    },
                    {
                        name: 'status',
                        type: 'nvarchar(20)',
                        default: "'pending'"
                    },
                    {
                        name: 'createdAt',
                        type: 'datetime2',
                        default: 'GETDATE()'
                    }
                ]
            }),
            true
        );

        // add foreign key
        await queryRunner.createForeignKey(
            'orders',
            new TableForeignKey({
                columnNames: ['userId'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'CASCADE'
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('orders');
        const foreignKey = table?.foreignKeys.find(
            fk => fk.columnNames.indexOf('userId') !== -1,
        );
        await queryRunner.dropForeignKey('orders', foreignKey as TableForeignKey);
        await queryRunner.dropTable('orders');
    }

}
