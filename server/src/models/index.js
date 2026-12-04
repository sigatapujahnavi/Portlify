import User from './User.js';
import EmailVerification from './EmailVerification.js';
import PasswordReset from './PasswordReset.js';
import Resume from './Resume.js';
import Portfolio from './Portfolio.js';
import PortfolioGeneration from './PortfolioGeneration.js';
import Template from './Template.js';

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
User.hasMany(Portfolio, {
  foreignKey: 'user_id',
  as: 'portfolios',
});

Portfolio.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user',
});

Resume.hasMany(Portfolio, {
  foreignKey: 'resume_id',
  as: 'portfolios',
});

Portfolio.belongsTo(Resume, {
  foreignKey: 'resume_id',
  as: 'resume',
});
User.hasMany(PortfolioGeneration, {
  foreignKey: 'user_id',
  as: 'portfolioGenerations',
});

PortfolioGeneration.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user',
});

Portfolio.hasMany(PortfolioGeneration, {
  foreignKey: 'portfolio_id',
  as: 'generations',
});

PortfolioGeneration.belongsTo(Portfolio, {
  foreignKey: 'portfolio_id',
  as: 'portfolio',
});
export { 
    User,
    EmailVerification,
    PasswordReset,
    Resume,
    Portfolio,
    PortfolioGeneration,
    Template
};
