# TypeORM Database Migration Example

## Clone Project
```shell
git clone git@github.com:asepmaryana/migration.git
```

## Install Package
Before install package, make sure you use minimum nodejs version 20.
```shell
npm i 
```

## Generate A Blank Migration File
```shell
npm run migration:create src/migration/create-users-table
```

## Run Pending Migration
```shell
npm run migration:run
```

## Revert Last Migration
```shell
npm run migration:revert
```

## Show Migration Status
```shell
npm run migration:status
```

## Write Migration Script Using Migration API
```typescript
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
```

## Write Migration Script Using Plain SQL Query
```typescript
import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

export class AddPhoneToUsers1767240961970 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE orders ADD customerId uniqueidentifier`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE orders DROP customerId`);
    }

}
```