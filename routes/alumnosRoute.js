const express = require("express");
const conectar = require("../database/db");
const createPDF = require("../test");

const router = express.Router();

router.get("/", (req, res) => {
  createPDF();
  conectar.query(
    "select * from carnet_estudiante where impreso = 'NO'",
    (error, results) => {
      if (error) {
        console.log(error);
      } else {
        res.render("index", { results: results });
      }
    }
  );
});

router.get("/agregarAlumno", (req, res) => {
  res.render("agregarAlumno");
});

router.post("/agregarAlumno", (req, res) => {
  const data = {
    apellido1: req.body.apellido1,
    apellido2: req.body.apellido2,
    nombre1: req.body.nombre1,
    nombre2: req.body.nombre2,
    numero_identificacion: req.body.numero_identificacion,
    telefono: null,
    foto: req.body.numero_identificacion + ".jpg",
    carrera: req.body.carrera,
    correo: req.body.numero_identificacion + "@istvicenteleon.edu.ec",
    nivel: req.body.nivel,
    paralelo: req.body.paralelo,
    jornada: req.body.jornada,
    periodo_academico: req.body.periodo_academico,
    tipo_sangre: req.body.tipo_sangre,
  };
  console.log(data);
  conectar.query(
    "insert into carnet_estudiante set ?",
    data,
    (error, result) => {
      if (error) {
        console.log(error);
      } else {
        console.log("Registro ingresado");
        res.redirect("/");
      }
    }
  );
});

router.post("/buscarPorCedula", (req, res) => {
  conectar.query(
    "select * from carnet_estudiante where numero_identificacion = ?",
    req.body.numero_identificacion,
    (error, result) => {
      if (error) {
        console.log("Error en la consulta");
      } else {
        res.render("index", { results: result });
      }
    }
  );
});

router.get("/modificarAlumno/:id", (req, res) => {
  let id = req.params.id;
  conectar.query(
    "select * from carnet_estudiante where id = ?",
    id,
    (error, result) => {
      if (error) {
        console.log("Error en la consulta");
      } else {
        console.log(result);
        res.render("modificarAlumno", { result: result[0] });
      }
    }
  );
});

router.post("/modificarAlumno", (req, res) => {
  console.log("Para modificar registros", req.body);
  const data = {
    apellido1: req.body.apellido1,
    apellido2: req.body.apellido2,
    nombre1: req.body.nombre1,
    nombre2: req.body.nombre2,
    numero_identificacion: req.body.numero_identificacion,
    telefono: null,
    foto: req.body.numero_identificacion + ".jpg",
    carrera: req.body.carrera,
    correo: req.body.numero_identificacion + "@istvicenteleon.edu.ec",
    nivel: req.body.nivel,
    paralelo: req.body.paralelo,
    jornada: req.body.jornada,
    periodo_academico: req.body.periodo_academico,
    tipo_sangre: req.body.tipo_sangre,
    impreso: req.body.impreso,
  };
  const id = req.body.id;
  conectar.query(
    "update carnet_estudiante set ? where id = ?",
    [data, id],
    (error, result) => {
      if (error) {
        console.log(error);
      } else {
        res.redirect("/");
      }
    }
  );
});

router.get("/impresoAlumno/:id", (req, res) => {
  console.log(req.params.id);
  var id = req.params.id;
  conectar.query(
    "update carnet_estudiante set impreso ='SI' where id = ?",
    id,
    (error, result) => {
      if (error) {
        console.log(error);
      } else {
        res.redirect("/");
      }
    }
  );
});

router.get("/generarCarnet", (req, res) => {
  res.send("Generando Carnets");
});

module.exports = router;
