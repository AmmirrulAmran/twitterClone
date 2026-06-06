module.exports = (sequelize, DataTypes) => {
  const Posts = sequelize.define("Posts", { //"Posts is the name of the DB Object"
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    postText: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    username: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  // 1 to Many rel

  Posts.associate = (models)=>{
    Posts.hasMany(models.Comments,{
      foreignKey: "PostId",
      onDelete: "cascade", // a deleted post would delete all associated comments
    })
  }

  return Posts;
};
