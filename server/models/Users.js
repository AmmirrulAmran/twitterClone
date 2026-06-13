module.exports = (sequelize, DataTypes) => {
  const Users = sequelize.define("Users", { //"Posts is the name of the DB Object"


    username: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  // 1 to Many rel


//   Users.associate = (models)=>{
//     Users.hasMany(models.Posts,{
//         onDelete: "cascade",
//     })
//   }

  return Users;
};
