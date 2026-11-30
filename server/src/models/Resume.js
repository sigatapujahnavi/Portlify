//server/src/models/Resume.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Resume = sequelize.define(
  'Resume',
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
    original_file_name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    file_size: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    extracted_text: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    parsed_data: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
  },
  {
    tableName: 'resumes',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default Resume;