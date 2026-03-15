'use strict'

const db = require('../config/db');
const Seccion = db.Seccion;

async function findAll(req, res){
    Seccion.findAll()
    .then(data => {
        res.status(200).send(data);
    })
    .catch(error =>{
        res.status(400).send(error);
    })
}

module.exports = {
    findAll
}