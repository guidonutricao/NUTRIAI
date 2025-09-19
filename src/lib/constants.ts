// Constantes da aplicação

// Webhook da IA para processamento de dados
export const AI_WEBHOOK_URL = 'https://n8n.guidonutri.com/webhook/9c2775f4-d71e-49d1-98de-103c157e6f9c'

// Tipos de eventos enviados para o webhook
export const WEBHOOK_EVENTS = {
  USER_REGISTRATION: 'user_registration',
  ANAMNESE_COMPLETED: 'anamnese_completed',
  CHAT_MESSAGE: 'chat_message',
  CONNECTION_TEST: 'connection_test'
} as const

// Configurações da aplicação
export const APP_CONFIG = {
  WEBHOOK_TIMEOUT: 10000, // 10 segundos
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000 // 1 segundo
} as const