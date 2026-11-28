import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import swaggerJSDoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'
import usuariosRouter from './routes/usuarios.routes.js'
import tarefasRouter from './routes/atividades.routes.js'
import authRouter from './routes/auth.routes.js'
import rankingRouter from './routes/ranking.routes.js'

const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'API Gerenciador de Tarefas',
      version: '1.0.0',
      description: 'API do TCC: gerenciador de tarefas.'
    }
  },
  apis: ['./src/routes/*.routes.js']
}

const loggerAuditoria = (req, res, next) => {
  const hora = new Date().toLocaleTimeString('pt-BR')
  console.log(`[AUDITORIA - ${hora}] ${req.method} ${req.url}`)
  next()
}

const app = express()

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(loggerAuditoria)
app.use(express.json())
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerJSDoc(swaggerOptions)))

app.use('/usuarios', usuariosRouter)
app.use('/tarefas', tarefasRouter)
app.use('/login', authRouter)
app.use('/ranking', rankingRouter)

const PORT = process.env.PORT || 3000
app.listen(PORT, '0.0.0.0', () => console.log(`Servidor rodando na porta ${PORT}`))
