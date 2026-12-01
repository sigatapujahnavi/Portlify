export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('resumes', {
    id: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    user_id: {
      type: Sequelize.UUID,
      allowNull: false,
      unique: true,
      references: {
        model: 'users',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    original_file_name: {
      type: Sequelize.STRING(255),
      allowNull: false,
    },
    file_size: {
      type: Sequelize.INTEGER,
      allowNull: false,
    },
    extracted_text: {
      type: Sequelize.TEXT,
      allowNull: false,
    },
    parsed_data: {
      type: Sequelize.JSONB,
      allowNull: true,
    },
    created_at: {
      type: Sequelize.DATE,
      allowNull: false,
    },
    updated_at: {
      type: Sequelize.DATE,
      allowNull: false,actual
    },
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('resumes');
}