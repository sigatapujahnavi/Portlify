import User from './User.js';
import EmailVerification from './EmailVerification.js';
import PasswordReset from './PasswordReset.js';
import Resume from './Resume.js';

//Model relationships

User.hasOne(EmailVerification, {
    foreignKey: 'user_id',
    as:'emailVerification',
});

EmailVerification.belongsTo(User, {
    foreignKey: 'user_id',
    as:'user',
});
User.hasOne(PasswordReset, {
  foreignKey: 'user_id',
  as: 'passwordReset',
});

PasswordReset.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user',
});

User.hasOne(Resume, {
  foreignKey: 'user_id',
  as: 'resume',
});

Resume.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user',
});
export { 
    User,
    EmailVerification,
    PasswordReset,
    Resume
};