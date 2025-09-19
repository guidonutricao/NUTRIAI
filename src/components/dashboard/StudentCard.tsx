import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  MessageSquare, 
  TrendingUp, 
  Calendar,
  User,
  Target,
  MoreVertical
} from "lucide-react";
import { Student } from "@/hooks/useStudents";

interface StudentCardProps {
  student: Student;
  progress?: number;
  age?: number;
}

export function StudentCard({ student, progress = 0, age }: StudentCardProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getStatusColor = (progress: number) => {
    if (progress >= 80) return "bg-green-100 text-green-800";
    if (progress >= 60) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  const getStatusText = (progress: number) => {
    if (progress >= 80) return "Excelente";
    if (progress >= 60) return "Em progresso";
    return "Iniciando";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="flex items-center space-x-3">
          <Avatar className="w-12 h-12">
            <AvatarFallback className="gradient-primary text-white font-semibold">
              {getInitials(student.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold text-foreground">{student.name}</h3>
            <Badge className={getStatusColor(progress)}>
              {getStatusText(progress)}
            </Badge>
          </div>
        </div>
        <Button variant="ghost" size="sm">
          <MoreVertical className="w-4 h-4" />
        </Button>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progresso do Perfil</span>
            <span className="font-medium">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          {student.weight_kg && (
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">Peso:</span>
              <span className="font-medium">{student.weight_kg}kg</span>
            </div>
          )}
          
          {age && (
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">Idade:</span>
              <span className="font-medium">{age} anos</span>
            </div>
          )}
        </div>

        {/* Goal and Diet Type */}
        {(student.goal || student.diet_type) && (
          <div className="space-y-2">
            {student.goal && (
              <div className="flex items-center space-x-2 text-sm">
                <Target className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">Meta:</span>
                <span className="font-medium truncate">{student.goal}</span>
              </div>
            )}
            
            {student.diet_type && (
              <Badge variant="outline" className="text-xs">
                {student.diet_type}
              </Badge>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex space-x-2 pt-2">
          <Button size="sm" className="flex-1">
            <MessageSquare className="w-4 h-4 mr-2" />
            Mensagem
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Calendar className="w-4 h-4 mr-2" />
            Ver Plano
          </Button>
        </div>

        {/* Registration date */}
        <p className="text-xs text-muted-foreground">
          Cadastrado em: {formatDate(student.created_at)}
        </p>
      </CardContent>
    </Card>
  );
}