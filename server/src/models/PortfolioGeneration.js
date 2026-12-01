import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const PortfolioGeneration = sequelize.define(
  'PortfolioGeneration',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    portfolio_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    tableName: 'portfolio_generations',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
  }
);

export default PortfolioGeneration;