const {Sequelize, DataTypes} = require("sequelize");
const dbConfig = require("../config/dbConfig");
const {db_name, user, password, host,
  port, dialect, pool
} = dbConfig;

const sequelize = new Sequelize(db_name,user,password,{
  host,
  port,
  dialect,
  pool
});

sequelize.authenticate()
.then(()=>{
  console.log("Database Connected");
}).catch((err)=>{
  console.log("Unable to connect to database",err);
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

sequelize.sync({force: false}).then(()=>{
  console.log("Synced Done");
});

module.exports = db;
