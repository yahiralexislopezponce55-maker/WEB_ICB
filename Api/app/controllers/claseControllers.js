'use strict'

const db = require('../config/db');
const Clases = db.Clases;

async function findAll(req, res){
    Clases.findAll()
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