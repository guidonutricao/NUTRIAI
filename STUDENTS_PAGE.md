# Página de Alunos - Sistema Educacional

## Visão Geral
Uma página moderna e interativa para gerenciar alunos usando componentes do Magic UI com design sofisticado e animações fluidas.

## Funcionalidades

### 🎨 Design Moderno
- **Magic Cards**: Cards interativos com efeito spotlight que segue o cursor
- **Shimmer Button**: Botão com efeito de brilho animado
- **Animated Gradient Text**: Texto com gradiente animado
- **Grid Pattern**: Padrão de grade animado no fundo

### 📊 Dashboard de Estatísticas
- Total de alunos
- Alunos ativos
- Média geral (CRA)
- Número de cursos ativos

### 🔍 Funcionalidades de Busca e Filtro
- Busca por nome, email ou curso
- Filtros por status (Todos, Ativos, Trancados)
- Interface responsiva

### 👥 Cards de Alunos
Cada card exibe:
- Avatar do aluno
- Nome e curso
- Status com badge colorido
- Informações de contato (email, telefone)
- Localização
- Data de matrícula
- Semestre atual
- CRA com código de cores

### 🎯 Componentes Magic UI Utilizados

1. **MagicCard**
   - Efeito spotlight interativo
   - Gradiente customizável
   - Bordas animadas

2. **ShimmerButton**
   - Animação de brilho perimetral
   - Cores customizáveis
   - Efeito de profundidade

3. **AnimatedGradientText**
   - Gradiente animado
   - Efeito de máscara
   - Transições suaves

4. **GridPattern**
   - Padrão SVG animado
   - Opacidade variável
   - Efeito de profundidade

## Estrutura de Dados

```typescript
interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  course: string;
  semester: string;
  gpa: number;
  status: "Ativo" | "Trancado" | "Formado";
  avatar: string;
  enrollmentDate: string;
  city: string;
}
```

## Navegação
- Navbar fixa no topo
- Links para Início, Alunos e Planos
- Indicador visual da página ativa

## Responsividade
- Grid adaptativo (1-3 colunas)
- Layout mobile-first
- Componentes flexíveis

## Acesso
Navegue para `/students` para visualizar a página de alunos.

## Tecnologias
- React + TypeScript
- Tailwind CSS
- Magic UI Components
- Lucide React Icons
- React Router DOM