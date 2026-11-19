

import jwt from 'jsonwebtoken'

export function autenticar(req, res, next) {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        erro: 'Token não informado.'
      })
    }

    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    if (!decoded.id) {
      return res.status(401).json({
        erro: 'Token inválido.'
      })
    }

    req.usuarioId = decoded.id
    next()
  } catch (erro) {
    return res.status(401).json({
      erro: 'Token inválido ou expirado.'
    })
  }
}


