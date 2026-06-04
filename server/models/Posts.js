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

  return Posts;
};
