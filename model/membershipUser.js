const { Sequelize } = require("../config/database");

module.exports = (sequelize, DataTypes) => {
  const MembershipUser = sequelize.define("membershipUser", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: DataTypes.STRING,
    subscription_id: {
      type: DataTypes.STRING,
    },
    subscription_start_date: {
      type: DataTypes.STRING,
    },
    subscription_end_date: DataTypes.STRING,
    total_amount:{
      type: DataTypes.INTEGER,
    },
    discountType:{
      type: DataTypes.STRING,
    },
    discountValue:{
      type: DataTypes.INTEGER,
    },
    netAmount:{
      type: DataTypes.INTEGER,
    },
    Status:{
      type: DataTypes.STRING,
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      name: "createdAt",
      field: "created_at",
    },
    updatedAt: {
      type: DataTypes.DATE,
      name: "updatedAt",
      field: "updated_at",
    },
  });
  return MembershipUser;
};
