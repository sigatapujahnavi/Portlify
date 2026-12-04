export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('templates', {
    id: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },

    key: {
      type: Sequelize.STRING(100),
      allowNull: false,
      unique: true,
    },

    name: {
      type: Sequelize.STRING(100),
      allowNull: false,
    },

    description: {
      type: Sequelize.TEXT,
      allowNull: true,
    },

    category: {
      type: Sequelize.STRING(100),
      allowNull: false,
    },

    experience_levels: {
      type: Sequelize.ARRAY(Sequelize.STRING),
      allowNull: false,
      defaultValue: [],
    },

    preview_image_url: {
      type: Sequelize.TEXT,
      allowNull: true,
    },

    component_key: {
      type: Sequelize.STRING(100),
      allowNull: false,
    },

    is_active: {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },

    display_order: {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },

    created_at: {
      type: Sequelize.DATE,
      allowNull: false,
    },

    updated_at: {
      type: Sequelize.DATE,
      allowNull: false,
    },
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('templates');
}