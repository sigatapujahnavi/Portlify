import {DataTypes} from 'sequelize';
import sequelize from '../config/database.js';

const EmailVerification = sequelize.define( 
    'EmailVerification',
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

        otp_hash: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        expires_at: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        attempts: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
        },
        last_sent_at: {
            type: DataTypes.DATE,
            allowNull: false,
        },
    },
    {
        tableName: 'email_verifications',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
    }
);
export default EmailVerification;