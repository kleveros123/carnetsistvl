const mysql = require("mysql2");

const conectar = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "codeigniter_app_db",
  // host: "roundhouse.proxy.rlwy.net",
  // user: "root",
  // password: "dc5Ecd4gAedfEGD2G6CFE21bgGBbAfD3",
  // database: "railway",
  // port: 20105
  // database: "codeigniter_app_db",
});

conectar.connect((error) => {
  if (error) {
    throw error;
  } else {
    console.log("Conectado a la BDD");
  }
});

module.exports = conectar;
