export async function up(queryInterface, Sequelize) {
  await queryInterface.addColumn('password_resets', 'attempts', {
    type: Sequelize.INTEGER,
    allowNull: false,
    defaultValue: 0,
  });
}

export async function down(queryInterface) {
  await queryInterface.removeColumn('password_resets', 'attempts');
}