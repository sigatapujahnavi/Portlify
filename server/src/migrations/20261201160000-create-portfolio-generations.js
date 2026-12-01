export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('portfolio_generations', {
    id: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    user_id: {
      type: Sequelize.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    portfolio_id: {
      type: Sequelize.UUID,
      allowNull: false,
      references: {
        model: 'portfolios',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    created_at: {
      type: Sequelize.DATE,
      allowNull: false,
    },
  });

  await queryInterface.addIndex('portfolio_generations', [
    'user_id',
    'created_at',
  ]);
}

export async function down(queryInterface) {
  await queryInterface.dropTable('portfolio_generations');
}