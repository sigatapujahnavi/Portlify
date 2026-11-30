import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const PasswordReset = sequelize.define(
  'PasswordReset',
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
      unique: true,
    },
    token_hash: {
      type: DataTypes.STRING(64),
      allowNull: false,
    },
    attempts: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
    },
    expires_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    last_sent_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: 'password_resets',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default PasswordReset;