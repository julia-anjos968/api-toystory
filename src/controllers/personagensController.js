import dados from "./../models/dados.js";
const { personagens } = dados;

const GetAllPersonagens = (req, res) => {
    const resultado = personagens;

    res.status(200).json({
        total: resultado.length,
        personagens: resultado
    })
}

const getPersonagemById = (req, res) => {
    let id = parseInt(req.params.id);

    const personagem = personagem.find(p => p.id === id);

    res.status(200).json({
        success: true,
        personagem: personagem
    })
}

const createPersonagem = (req, res) => {
    const { id, nome, tipo, anoFabricacao, cor, quantidadeEstoque} = req.body;

    if(!nome || !tipo) {
        return res.status(200).json ({
            success: false,
            message: "Nome e tipo sao obrigatorios!"
        });
    }

    const novoPersonagem = {
        id: personagens.length + 1,
        nome: nome, 
        tipo: tipo,
        anoFabricacao: anoFabricacao,
        cor: cor, 
        quantidadeEstoque: quantidadeEstoque
    }

    // Push no array
    personagens.push(novoPersonagem);

    res.status(201).json ({
        success: true,
        message: "Personagem cadastrado com sucesso!",
        personagem: novoPersonagem
    })
}

const deletePersonagem = (req, res) => {
    let id = parseInt(req.params.id);

    // Vericar se esse id existe.
    const personagemParaRemover = personagens.find(p => p.id === id);

    if(!personagemParaRemover) {
        return res.status(404).json({
            success: false,
            message: `Esse personagem nao existe, ${id}`
        })
    }

    const personagensFiltrados = personagens.filter(personagem => personagem.id !== id);

    personagens.splice(0, personagens.length, ...personagensFiltrados);

    res.status(200).json ({
        success: true,
        message: "O personagem foi removido com sucesso",
        personagemRemovido: personagemParaRemover
    })
}

const updatePersonagem = (req, res) => {
    const id = parseInt(req.params.id);

    const { nome, tipo, anoFabricacao, cor, quantidadeEstoque } = req.body;

    const idParaEditar = id;

    if(isNaN(idParaEditar)) {
        return res.status(400).json({
            sucess: false,
            message: "O id deve ser um número válido!"
        })
    }

    const personagemExiste = personagens.find(personagem => personagem.id === idParaEditar);

    if (!personagemExiste) {
        return res.status(404).json({
            success: false,
            message: `Personagem com Id: ${id} não existe.`
        })
    }
    const personagensAtualizados = personagens.map(personagem => personagem.id === idParaEditar ? {
        ...personagem,
        ...(nome && {nome}),
        ...(tipo && {tipo}),
        ...(anoFabricacao && {anoFabricacao: parseInt (anoFabricacao)})
    } : personagem)

    personagens.splice(0, personagens.length, ... personagensAtualizados);

    const personagemNovo = personagens.find(personagem => personagem.id === idParaEditar);

    res.status(200).json({
        success: true,
        message: `Dados do personagem ID ${idParaEditar} atualizados com sucesso!`,
        personagem: personagemNovo
    })

}
export {GetAllPersonagens, getPersonagemById, createPersonagem, deletePersonagem, updatePersonagem};