import { MigrationInterface, QueryRunner, TableColumn, TableForeignKey } from "typeorm";

export class AddCustomerToOrders1767242532613 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        // add column
        await queryRunner.addColumn(
            'orders',
            new TableColumn({
                name: 'customerId',
                type: 'uniqueidentifier',
                isNullable: true
            })
        );

        // add foreign key
        await queryRunner.createForeignKey(
            'orders',
            new TableForeignKey({
                columnNames: ['customerId'],
                referencedDatabase: 'mdm',
                //referencedSchema: 'dbo',
                referencedTableName: 'customers',
                referencedColumnNames: ['id'],
                onDelete: 'CASCADE'
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('orders');
        const foreignKey = table?.foreignKeys.find(
            fk => fk.columnNames.indexOf('customerId') !== -1,
        );
        await queryRunner.dropForeignKey('orders', foreignKey as TableForeignKey);
        await queryRunner.dropTable('orders');
    }

}
