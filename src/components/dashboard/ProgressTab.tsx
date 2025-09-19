import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Plus, Scale, Ruler } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase, WeightEntry, MeasurementEntry } from '@/lib/supabase'
import { toast } from 'sonner'

export default function ProgressTab() {
  const { user } = useAuth()
  const [weightEntries, setWeightEntries] = useState<WeightEntry[]>([])
  const [measurementEntries, setMeasurementEntries] = useState<MeasurementEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [isAddingWeight, setIsAddingWeight] = useState(false)
  const [isAddingMeasurement, setIsAddingMeasurement] = useState(false)
  
  // Form states
  const [newWeight, setNewWeight] = useState('')
  const [newMeasurements, setNewMeasurements] = useState({
    chest: '',
    waist: '',
    hips: '',
    arms: '',
    thighs: '',
  })

  useEffect(() => {
    if (user) {
      fetchProgressData()
    }
  }, [user])

  const fetchProgressData = async () => {
    try {
      const [weightResponse, measurementResponse] = await Promise.all([
        supabase
          .from('weight_entries')
          .select('*')
          .eq('user_id', user?.id)
          .order('date', { ascending: true }),
        supabase
          .from('measurement_entries')
          .select('*')
          .eq('user_id', user?.id)
          .order('date', { ascending: true })
      ])

      if (weightResponse.error && weightResponse.error.code !== 'PGRST116') {
        throw weightResponse.error
      }
      if (measurementResponse.error && measurementResponse.error.code !== 'PGRST116') {
        throw measurementResponse.error
      }

      setWeightEntries(weightResponse.data || [])
      setMeasurementEntries(measurementResponse.data || [])
    } catch (error) {
      console.error('Error fetching progress data:', error)
    } finally {
      setLoading(false)
    }
  }

  const addWeightEntry = async () => {
    if (!newWeight || isAddingWeight) return

    setIsAddingWeight(true)
    try {
      const { data, error } = await supabase
        .from('weight_entries')
        .insert([
          {
            user_id: user?.id,
            weight: parseFloat(newWeight),
            date: new Date().toISOString().split('T')[0],
          }
        ])
        .select()
        .single()

      if (error) throw error

      setWeightEntries(prev => [...prev, data])
      setNewWeight('')
      toast.success('Peso registrado com sucesso!')
    } catch (error) {
      console.error('Error adding weight entry:', error)
      toast.error('Erro ao registrar peso')
    } finally {
      setIsAddingWeight(false)
    }
  }

  const addMeasurementEntry = async () => {
    if (isAddingMeasurement) return

    const hasAnyMeasurement = Object.values(newMeasurements).some(value => value.trim() !== '')
    if (!hasAnyMeasurement) {
      toast.error('Adicione pelo menos uma medida')
      return
    }

    setIsAddingMeasurement(true)
    try {
      const measurementData = {
        user_id: user?.id,
        date: new Date().toISOString().split('T')[0],
        chest: newMeasurements.chest ? parseFloat(newMeasurements.chest) : null,
        waist: newMeasurements.waist ? parseFloat(newMeasurements.waist) : null,
        hips: newMeasurements.hips ? parseFloat(newMeasurements.hips) : null,
        arms: newMeasurements.arms ? parseFloat(newMeasurements.arms) : null,
        thighs: newMeasurements.thighs ? parseFloat(newMeasurements.thighs) : null,
      }

      const { data, error } = await supabase
        .from('measurement_entries')
        .insert([measurementData])
        .select()
        .single()

      if (error) throw error

      setMeasurementEntries(prev => [...prev, data])
      setNewMeasurements({
        chest: '',
        waist: '',
        hips: '',
        arms: '',
        thighs: '',
      })
      toast.success('Medidas registradas com sucesso!')
    } catch (error) {
      console.error('Error adding measurement entry:', error)
      toast.error('Erro ao registrar medidas')
    } finally {
      setIsAddingMeasurement(false)
    }
  }

  const formatChartData = (entries: WeightEntry[]) => {
    return entries.map(entry => ({
      date: new Date(entry.date).toLocaleDateString('pt-BR'),
      weight: entry.weight,
    }))
  }

  const getLatestMeasurements = () => {
    if (measurementEntries.length === 0) return null
    return measurementEntries[measurementEntries.length - 1]
  }

  const getWeightChange = () => {
    if (weightEntries.length < 2) return null
    const latest = weightEntries[weightEntries.length - 1]
    const previous = weightEntries[weightEntries.length - 2]
    return latest.weight - previous.weight
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando sua evolução...</p>
        </div>
      </div>
    )
  }

  const weightChange = getWeightChange()
  const latestMeasurements = getLatestMeasurements()

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Peso Atual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {weightEntries.length > 0 
                ? `${weightEntries[weightEntries.length - 1].weight} kg`
                : 'Não registrado'
              }
            </div>
            {weightChange && (
              <p className={`text-xs ${weightChange > 0 ? 'text-red-600' : 'text-green-600'}`}>
                {weightChange > 0 ? '+' : ''}{weightChange.toFixed(1)} kg
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Registros de Peso</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weightEntries.length}</div>
            <p className="text-xs text-gray-600">Total de registros</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Medidas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{measurementEntries.length}</div>
            <p className="text-xs text-gray-600">Registros de medidas</p>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-4">
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Registrar Peso
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Registrar Peso</DialogTitle>
              <DialogDescription>
                Adicione seu peso atual para acompanhar sua evolução.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="weight">Peso (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  placeholder="Ex: 70.5"
                />
              </div>
              <Button onClick={addWeightEntry} disabled={isAddingWeight} className="w-full">
                {isAddingWeight ? 'Registrando...' : 'Registrar Peso'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Registrar Medidas
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Registrar Medidas</DialogTitle>
              <DialogDescription>
                Adicione suas medidas corporais. Você pode preencher apenas as que desejar.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="chest">Peito (cm)</Label>
                  <Input
                    id="chest"
                    type="number"
                    step="0.1"
                    value={newMeasurements.chest}
                    onChange={(e) => setNewMeasurements(prev => ({ ...prev, chest: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="waist">Cintura (cm)</Label>
                  <Input
                    id="waist"
                    type="number"
                    step="0.1"
                    value={newMeasurements.waist}
                    onChange={(e) => setNewMeasurements(prev => ({ ...prev, waist: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hips">Quadril (cm)</Label>
                  <Input
                    id="hips"
                    type="number"
                    step="0.1"
                    value={newMeasurements.hips}
                    onChange={(e) => setNewMeasurements(prev => ({ ...prev, hips: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="arms">Braços (cm)</Label>
                  <Input
                    id="arms"
                    type="number"
                    step="0.1"
                    value={newMeasurements.arms}
                    onChange={(e) => setNewMeasurements(prev => ({ ...prev, arms: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="thighs">Coxas (cm)</Label>
                  <Input
                    id="thighs"
                    type="number"
                    step="0.1"
                    value={newMeasurements.thighs}
                    onChange={(e) => setNewMeasurements(prev => ({ ...prev, thighs: e.target.value }))}
                  />
                </div>
              </div>
              <Button onClick={addMeasurementEntry} disabled={isAddingMeasurement} className="w-full">
                {isAddingMeasurement ? 'Registrando...' : 'Registrar Medidas'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Charts and Data */}
      <Tabs defaultValue="weight" className="w-full">
        <TabsList>
          <TabsTrigger value="weight">Evolução do Peso</TabsTrigger>
          <TabsTrigger value="measurements">Medidas Corporais</TabsTrigger>
        </TabsList>

        <TabsContent value="weight">
          <Card>
            <CardHeader>
              <CardTitle>Gráfico de Peso</CardTitle>
              <CardDescription>Acompanhe a evolução do seu peso ao longo do tempo</CardDescription>
            </CardHeader>
            <CardContent>
              {weightEntries.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={formatChartData(weightEntries)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="weight" 
                      stroke="#2563eb" 
                      strokeWidth={2}
                      dot={{ fill: '#2563eb' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center py-8">
                  <Scale className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500">Nenhum registro de peso encontrado</p>
                  <p className="text-sm text-gray-400">Registre seu peso para ver o gráfico de evolução</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="measurements">
          <Card>
            <CardHeader>
              <CardTitle>Medidas Corporais</CardTitle>
              <CardDescription>Suas medidas mais recentes</CardDescription>
            </CardHeader>
            <CardContent>
              {latestMeasurements ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {latestMeasurements.chest && (
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold">{latestMeasurements.chest} cm</div>
                      <div className="text-sm text-gray-600">Peito</div>
                    </div>
                  )}
                  {latestMeasurements.waist && (
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold">{latestMeasurements.waist} cm</div>
                      <div className="text-sm text-gray-600">Cintura</div>
                    </div>
                  )}
                  {latestMeasurements.hips && (
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold">{latestMeasurements.hips} cm</div>
                      <div className="text-sm text-gray-600">Quadril</div>
                    </div>
                  )}
                  {latestMeasurements.arms && (
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold">{latestMeasurements.arms} cm</div>
                      <div className="text-sm text-gray-600">Braços</div>
                    </div>
                  )}
                  {latestMeasurements.thighs && (
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold">{latestMeasurements.thighs} cm</div>
                      <div className="text-sm text-gray-600">Coxas</div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Ruler className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500">Nenhuma medida registrada</p>
                  <p className="text-sm text-gray-400">Registre suas medidas para acompanhar sua evolução</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}