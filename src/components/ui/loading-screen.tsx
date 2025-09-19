import { GridPattern } from '@/components/ui/grid-pattern'
import { Particles } from '@/components/ui/particles'
import AnimatedGradientText from '@/components/ui/animated-gradient-text'
import { Dumbbell } from 'lucide-react'

interface LoadingScreenProps {
  message?: string
}

export default function LoadingScreen({ message = "Carregando..." }: LoadingScreenProps) {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex items-center justify-center">
      {/* Background Effects */}
      <GridPattern 
        className="absolute inset-0 opacity-20" 
        width={60} 
        height={60}
        maxOpacity={0.1}
      />
      <Particles
        className="absolute inset-0"
        quantity={50}
        ease={80}
        color="#ffffff"
        refresh
      />
      
      <div className="relative z-10 text-center">
        <AnimatedGradientText className="mb-8">
          <Dumbbell className="w-6 h-6 mr-2 animate-pulse" />
          Fitness AI Platform
        </AnimatedGradientText>
        
        <div className="mb-6">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-pink-500 rounded-full animate-spin mx-auto" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          </div>
        </div>
        
        <h2 className="text-xl font-semibold mb-2">
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {message}
          </span>
        </h2>
        
        <p className="text-gray-400 text-sm">
          Preparando sua experiência fitness personalizada...
        </p>
      </div>
    </div>
  )
}