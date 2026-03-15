'use strict'

const db = require('../config/db');
const Maestros = db.Maestros;

async function findAll(req, res){
    Maestros.findAll()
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