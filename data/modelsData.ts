// Importamos los íconos desde la librería
import { 
  Square3Stack3DIcon, // Para Boehm (Jerarquía/Capas)
  ArrowPathIcon,      // Para Deming (Ciclo)
  TrophyIcon,         // Para Baldrige (Excelencia/Premios)
  ChartBarIcon,       // Para EFQM (Resultados/Gráficos)
  PuzzlePieceIcon     // Para Dromey (Componentes de software)
} from '@heroicons/react/24/outline';

export const modelsData = [
  {
    id: 1,
    name: "Modelo de Boehm",
    creationYear: 1978,
    age: 48,
    applications: "Desarrollo a gran escala, evaluación de usabilidad y mantenimiento.",
    consistsOf: "Define la calidad en una estructura jerárquica de características de alto, medio y bajo nivel.",
    brief: "Se enfoca en evaluar si el software hace lo que el usuario quiere y si usa los recursos de forma eficiente.",
    icon: Square3Stack3DIcon
  },
  {
    id: 2,
    name: "Modelo de Deming",
    creationYear: 1950,
    age: 76,
    applications: "Mejora continua en procesos industriales, empresariales y tecnológicos.",
    consistsOf: "Se basa en el ciclo PDCA (Planificar, Hacer, Verificar, Actuar) para el control constante.",
    brief: "Plantea que la calidad no se logra inspeccionando errores al final, sino mejorando el proceso desde el inicio.",
    icon: ArrowPathIcon
  },
  {
    id: 3,
    name: "Modelo de Baldrige",
    creationYear: 1987,
    age: 39,
    applications: "Evaluación integral de la excelencia organizacional y gestión de calidad.",
    consistsOf: "Evalúa 7 criterios: Liderazgo, Estrategia, Clientes, Medición, Fuerza laboral, Operaciones y Resultados.",
    brief: "Es un marco de referencia que busca la excelencia alineando todos los recursos de una empresa.",
    icon: TrophyIcon
  },
  {
    id: 4,
    name: "Modelo EFQM",
    creationYear: 1991,
    age: 35,
    applications: "Autoevaluación competitiva en organizaciones (principalmente europeas).",
    consistsOf: "Marco no prescriptivo de 9 criterios divididos en 'Agentes facilitadores' y 'Resultados'.",
    brief: "Mide el impacto de la gestión y el liderazgo directamente en la satisfacción del cliente y la sociedad.",
    icon: ChartBarIcon
  },
  {
    id: 5,
    name: "Modelo de Dromey",
    creationYear: 1995,
    age: 31,
    applications: "Construcción y evaluación de calidad del software desde la perspectiva del programador.",
    consistsOf: "Relaciona los atributos de calidad globales con las propiedades estructurales del código y componentes.",
    brief: "Afirma que la calidad general de un sistema es la suma de la calidad de sus componentes individuales.",
    icon: PuzzlePieceIcon
  }
];