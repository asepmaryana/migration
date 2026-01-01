import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

export class AddPhoneToUsers1767240961970 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn(
            'users',
            new TableColumn({
                name: 'phone',
                type: 'nvarchar(20)',
                isNullable: true
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropColumn('users', 'phone');
    }

}
