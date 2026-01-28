const HomeModel = require("../models/HomeModel")

HomeModel.create({
    titulo:"outra coisa,",
    descricao:"outra descrição"
}).then(dados =>{console.log(dados)})
    .catch(e => console.log(e))

exports.paginaInicial = (req, res) =>{
    res.render('index')
}
exports.trataPost = (req,res) =>{
    res.send(req.body.cliente)
}