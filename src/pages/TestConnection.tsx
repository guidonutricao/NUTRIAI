import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { supabase } from '@/lib/supabase'
import { AI_WEBHOOK_URL, WEBHOOK_EVENTS } from '@/lib/constants'
import { toast } from 'sonner'
import { CheckCircle, XCircle, Loader2, Database, User, Wifi } from 'lucide-react'

export default function TestConnection() {
  const [testing, setTesting] = useState(false)
  const [results, setResults] = useState<any>({})

  const runTests = async () => {
    setTesting(true)
    setResults({})
    
    const testResults: any = {}

    // Teste 1: Conectividade básica
    try {
      console.log('Testando conectividade básica...')
      const response = await fetch(import.meta.env.VITE_SUPABASE_URL + '/rest/v1/', {
        headers: {
          'apikey': import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
        }
      })
      testResults.connectivity = response.ok
      console.log('Conectividade:', response.ok)
    } catch (error) {
      testResults.connectivity = false
      console.error('Erro de conectividade:', error)
    }

    // Teste 2: Autenticação
    try {
      console.log('Testando autenticação...')
      const { data, error } = await supabase.auth.getUser()
      testResults.auth = !error && data.user !== null
      testResults.user = data.user
      console.log('Autenticação:', !error, data.user?.email)
    } catch (error) {
      testResults.auth = false
      console.error('Erro de autenticação:', error)
    }

    // Teste 3: Acesso à tabela anamnese
    try {
      console.log('Testando acesso à tabela anamnese...')
      const { data, error } = await supabase
        .from('anamnese')
        .select('count')
        .limit(1)
      
      testResults.tableAccess = !error
      console.log('Acesso à tabela:', !error)
      if (error) console.error('Erro na tabela:', error)
    } catch (error) {
      testResults.tableAccess = false
      console.error('Erro ao acessar tabela:', error)
    }

    // Teste 4: Inserção de teste
    if (testResults.auth && testResults.tableAccess) {
      try {
        console.log('Testando inserção...')
        const testData = {
          user_id: testResults.user.id,
          data: { teste: true, timestamp: new Date().toISOString() },
          status: 'test'
        }
        
        const { error } = await supabase
          .from('anamnese')
          .insert([testData])
        
        testResults.insertion = !error
        console.log('Inserção:', !error)
        if (error) console.error('Erro na inserção:', error)
        
        // Limpar dados de teste
        if (!error) {
          await supabase
            .from('anamnese')
            .delete()
            .eq('status', 'test')
            .eq('user_id', testResults.user.id)
        }
      } catch (error) {
        testResults.insertion = false
        console.error('Erro ao inserir:', error)
      }
    }

    // Teste 5: Webhook
    try {
      console.log('Testando webhook...')
      const response = await fetch(AI_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: WEBHOOK_EVENTS.CONNECTION_TEST,
          timestamp: new Date().toISOString()
        })
      })
      testResults.webhook = response.ok
      console.log('Webhook:', response.ok)
    } catch (error) {
      testResults.webhook = false
      console.error('Erro no webhook:', error)
    }

    setResults(testResults)
    setTesting(false)
  }

  const TestResult = ({ label, result, icon: Icon }: any) => (
    <div className="flex items-center justify-between p-3 border border-gray-700 rounded-lg">
      <div className="flex items-center space-x-3">
        <Icon className="h-5 w-5 text-gray-400" />
        <span className="text-gray-300">{label}</span>
      </div>
      <div className="flex items-center space-x-2">
        {result === undefined ? (
          <span className="text-gray-500">-</span>
        ) : result ? (
          <CheckCircle className="h-5 w-5 text-green-500" />
        ) : (
          <XCircle className="h-5 w-5 text-red-500" />
        )}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-2xl mx-auto">
        <Card className="bg-gray-900/50 border-gray-700">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-white">
              Teste de Conectividade
            </CardTitle>
            <CardDescription className="text-gray-400">
              Verificar se todas as conexões estão funcionando
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <Button 
              onClick={runTests} 
              disabled={testing}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
            >
              {testing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Testando...
                </>
              ) : (
                'Executar Testes'
              )}
            </Button>

            {Object.keys(results).length > 0 && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white mb-4">Resultados:</h3>
                
                <TestResult 
                  label="Conectividade com Supabase"
                  result={results.connectivity}
                  icon={Wifi}
                />
                
                <TestResult 
                  label="Autenticação do Usuário"
                  result={results.auth}
                  icon={User}
                />
                
                <TestResult 
                  label="Acesso à Tabela Anamnese"
                  result={results.tableAccess}
                  icon={Database}
                />
                
                <TestResult 
                  label="Inserção de Dados"
                  result={results.insertion}
                  icon={Database}
                />
                
                <TestResult 
                  label="Webhook da IA"
                  result={results.webhook}
                  icon={Wifi}
                />

                {results.user && (
                  <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                    <p className="text-sm text-gray-400">
                      <strong>Usuário:</strong> {results.user.email}
                    </p>
                    <p className="text-sm text-gray-400">
                      <strong>ID:</strong> {results.user.id}
                    </p>
                  </div>
                )}

                <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                  <p className="text-sm text-gray-400">
                    <strong>Supabase URL:</strong> {import.meta.env.VITE_SUPABASE_URL}
                  </p>
                  <p className="text-sm text-gray-400">
                    <strong>Key configurada:</strong> {import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ? 'Sim' : 'Não'}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 space-y-2">
              <Button 
                variant="outline" 
                onClick={() => window.location.href = '/anamnese'}
                className="w-full border-gray-600 text-gray-300"
              >
                Ir para Anamnese
              </Button>
              
              <Button 
                variant="outline" 
                onClick={() => window.location.href = '/dashboard'}
                className="w-full border-gray-600 text-gray-300"
              >
                Ir para Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}