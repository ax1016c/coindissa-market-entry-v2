"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Menu,
  ArrowLeft,
  ArrowRight,
  Microscope,
  GraduationCap,
  Trees,
  Stethoscope,
  HeartHandshake,
  Calculator,
  Target,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  TrendingUp,
  MapPin,
  Users,
  Award,
  BookOpen,
  Calendar,
  DollarSign,
  Building2,
  FlaskConical,
  Network,
  ShieldAlert,
  Lightbulb,
} from "lucide-react"

// =====================
// SOURCES DATA — FASE 2
// =====================

const sources: Record<number, { name: string; detail: string }> = {
  1: {
    name: "Hsu E.G. et al. 2025",
    detail: "Vet Ophthalmol 28:553–569 — doi:10.1111/vop.13244 — Adopción bi-manual en residencia oftálmica veterinaria",
  },
  2: {
    name: "Knight L.N. et al. 2023 Parte A",
    detail: "J Vet Med Educ — PMID 36917612 — doi:10.3138/jvme-2022-0081 — Solo 24.3% de supervisores ABVO requieren wet-lab de facoemulsificación",
  },
  3: {
    name: "Gelatt — Veterinary Ophthalmic Surgery",
    detail: "Veterian Key / Elsevier, capítulo 2: 'el microscopio operatorio es indispensable para cirugías corneales e intraoculares en todas las especies'",
  },
  4: {
    name: "BMC Medical Education 2021",
    detail: "Orbis-Cybersight Trujillo: incremento OSCAR +6.95 puntos (p<0.0001); 92% AV ≥20/60 post-entrenamiento",
  },
  5: {
    name: "Pantanelli et al. 2018",
    detail: "MedEdPORTAL — doi:10.15766/mep_2374-8265.10782 — Centro de simulación stand-alone: USD ~45,000",
  },
  6: {
    name: "ACVO-SAVES",
    detail: "acvo-saves.org — ~91,500 exámenes acumulados desde 2008; Epicur Pharma name-sake sponsor 2014–2027",
  },
  7: {
    name: "PRNewswire feb 2025",
    detail: "Fundación Antonio Haghenbeck — 34,500 esterilizaciones en 2024; >600,000 acumuladas",
  },
  8: {
    name: "El Universal / Excélsior 2025",
    detail: "Africam Safari — 'más de 5,700 ejemplares de 450 especies'",
  },
  9: {
    name: "UnoTV",
    detail: "Zoológico de Chapultepec — 'el único de todo el país que cuenta con un tomógrafo digital'",
  },
  10: {
    name: "AMMVEE — ammvee.org.mx",
    detail: "Afluencia oficial declarada XXXVIII Congreso Querétaro 2016: 1,500 personas. Asistencia real reciente variable (~700 en Boca del Río 2017)",
  },
  11: {
    name: "J Zoo Wildl Med 2004;35:520–524",
    detail: "Facoemulsificación bilateral en gorila Romina, Bristol Zoo 2002 — Redrobe, Watts, Crispin",
  },
  12: {
    name: "AZCARM",
    detail: "CIMBA Zoológico Guadalajara — 'el hospital veterinario más grande dentro de un zoológico latinoamericano'",
  },
  13: {
    name: "Beltrán, Gómez, Marulanda 2023",
    detail: "Ingeniería y Competitividad — doi:10.25100/iyc.v25i2.12819 — TE bovina: USD 96–238 por transferencia (Colombia)",
  },
  14: {
    name: "gcglobalchampions.com",
    detail: "Longines Global Champions Tour 2025: 16 destinos, >€36 millones en bolsa",
  },
  15: {
    name: "Soma Tech",
    detail: "Microscopios refurbished — 'hasta 50% por debajo del precio OEM'",
  },
}

function SourceRef({ number }: { number: number }) {
  const source = sources[number]
  if (!source) return null

  return (
    <Popover>
      <PopoverTrigger asChild>
        <sup className="text-amber-400 text-xs cursor-pointer hover:text-amber-300 transition-colors font-semibold ml-0.5">
          [{number}]
        </sup>
      </PopoverTrigger>
      <PopoverContent className="w-80 bg-slate-800 border-slate-700 text-slate-200">
        <div className="space-y-2">
          <p className="font-semibold text-amber-400">{source.name}</p>
          <p className="text-sm text-slate-300">{source.detail}</p>
        </div>
      </PopoverContent>
    </Popover>
  )
}

// =====================
// DATA — KEY FINDINGS
// =====================

const keyFindings = [
  {
    icon: Users,
    color: "amber",
    title: "El gremio es pequeño y mapeable",
    body: "Apenas ≈8–15 oftalmólogos veterinarios mexicanos hacen facoemulsificación. SOMOVE concentra al universo certificable, presidida por el Dr. Gustavo Adolfo García Sánchez (Oftalvet). Cualquier penetración pasa por SOMOVE y CLOVE.",
  },
  {
    icon: BookOpen,
    color: "sky",
    title: "La conversión es educativa, no técnica",
    body: "Hsu 2025 y Knight 2023 muestran que la adopción del microscopio depende de exposición durante residencia. Solo 24.3% de supervisores ABVO requieren wet-lab de facoemulsificación.",
    refs: [1, 2],
  },
  {
    icon: Stethoscope,
    color: "emerald",
    title: "Hospital FES Cuautitlán = cliente ancla equino",
    body: "AMMVEE proyecta hasta 1,500 asistentes en su congreso anual. Hospital de Equinos UNAM ya tiene quirófano dedicado a oftalmología — piloto natural para M220 F12 adaptado a globo equino.",
    refs: [10],
  },
  {
    icon: Trees,
    color: "violet",
    title: "Zoológicos = vitrina, no volumen",
    body: "3–5 unidades máximo en todo el subsector a horizonte 5 años. CIMBA Guadalajara (inversión MXN 50M, 'el más grande de LATAM') es el único hoy comprable; Chapultepec requiere licitación SEDEMA.",
    refs: [12],
  },
  {
    icon: DollarSign,
    color: "sky",
    title: "Financiamiento accesible, no preferencial",
    body: "LeaseMD, LeaseForU, Mako, Camelia, Abbe, Prolife — plazos 12–60m, 100% deducible, sin VR obligatorio. NAFIN no presta directo: garantiza vía banca comercial. El microscopio se paga con 4 cirugías/día × 2 días/mes a MXN 22,000–26,000.",
  },
  {
    icon: HeartHandshake,
    color: "rose",
    title: "Fundaciones = aliadas de marca, no canal de venta",
    body: "Haghenbeck (34,500 cirugías 2024), Milagros Caninos, Humane World México. El precedente más cercano es ACVO-SAVES: 91,500 exámenes acumulados, Epicur Pharma como name-sake 2014–2027. Modelo replicable para COINDISSA × Leica.",
    refs: [6, 7],
  },
]

// =====================
// DATA — V1 LUPAS → MICROSCOPIO
// =====================

const adoptionModels = [
  {
    name: "Orbis-Cybersight Trujillo, Perú",
    period: "2017–2020",
    description:
      "Tres cursos de 5 semanas con 21 residentes. Modelo: lecturas grabadas + wet-lab semanal subido a plataforma + grading anónimo.",
    impact: "OSCAR +6.95 puntos (p<0.0001); 92% AV ≥20/60 post-entrenamiento",
    refs: [4],
  },
  {
    name: "Phaco Training Center FK UNDIP",
    period: "Indonesia, desde 2015",
    description:
      "57 participantes iniciales; estructurado como didáctico + dry lab + wet lab. Demuestra modelo de centro subsidiado por industria.",
    impact: "Centro de entrenamiento sostenido por industria oftálmica",
  },
  {
    name: "ACVO-SAVES",
    period: "USA/CA/HK/PR/ES/UK, 16 años",
    description:
      "Veterinarios donan tiempo; Epicur Pharma como name-sake sponsor 2014–2027. México NO participa actualmente.",
    impact: "~91,500 exámenes acumulados; oportunidad clara de réplica MX",
    refs: [6],
  },
]

const somoveDirective = [
  { name: "Dr. Gustavo Adolfo García Sánchez", role: "Presidente", clinic: "Oftalvet CDMX (desde 1998)" },
  { name: "MVZ Magda Gómez Guajardo", role: "Vicepresidenta", clinic: "Eye Clinic Monterrey + Animal Home" },
  { name: "MVZ Aytzeé Piñón Cabrera", role: "Secretaria", clinic: "Oftalvet — residente ACVO 2022–2025" },
  { name: "Dr. D.J. Haeussler Jr. DACVO", role: "Asesor", clinic: "Especialista internacional" },
]

// =====================
// DATA — V2 ZOOLÓGICOS
// =====================

const zooInstitutions = [
  {
    name: "CIMBA — Zoológico Guadalajara",
    type: "Público",
    leader: "Luis Soto Rendón (Dir. Gral.) · David Espinosa Avilés (Dir. CIMBA)",
    investment: "~MXN 50M, inaugurado julio 2024",
    capability:
      "Tomógrafo, quirófano con anestesia, ultrasonido, rayos X. AZCARM lo declara el más grande de LATAM en un zoo.",
    fit: "Cliente más probable: M220 F12 o M530 OHX refurbished. Narrativa 'primer microscopio quirúrgico ocular en zoo LATAM'.",
    priority: "primary",
    refs: [12],
  },
  {
    name: "Zoológico de Chapultepec",
    type: "Público — SEDEMA CDMX",
    leader: "Dr. Alberto Lascuraín (Hospital) · Dr. Fernando Gual Sill (Dir. Gral. Zoos SEDEMA)",
    investment: "Tomógrafo digital — el único del país",
    capability:
      ">200 especies; atiende también San Juan de Aragón y Los Coyotes.",
    fit: "Requiere licitación pública SEDEMA. Firmar con Dirección de Hospital (Lascuraín), no con nivel político.",
    priority: "secondary",
    refs: [9],
  },
  {
    name: "Africam Safari",
    type: "Privado — Tecali de Herrera, Puebla",
    leader: "Frank Carlos Camacho Wardle (Dir. Gral., VP ALPZA)",
    investment: "5,700 ejemplares de 450 especies",
    capability:
      "Convenio BUAP 2015 para Hospital de Grandes Especies suspendido por falta de presupuesto. Depende operativamente de FMVZ-BUAP.",
    fit: "Backup si CIMBA o Chapultepec cierran con competencia. Verificar estatus BUAP antes de pitch.",
    priority: "tertiary",
    refs: [8],
  },
  {
    name: "Bioparque Estrella",
    type: "Privado — Montemorelos, NL",
    leader: "Virgilio Garza Flores (Grupo Vigía) — fundador",
    investment: "300 ha",
    capability:
      "Equipo veterinario in-house; veterinarios senior no nombrados públicamente.",
    fit: "Verificar liderazgo médico directamente. Potencial pero información limitada.",
    priority: "tertiary",
  },
]

const intlPrecedents = [
  {
    case: "Akron Zoo 2017",
    subject: "Tamarino león dorado 'Ana', 1.25 lb",
    team: "Sightpath Medical, Cleveland Eye Clinic + Great Lakes Veterinary Specialists",
    note: "Primera cirugía de cataratas en primate de tan baja masa; microinstrumentos ad-hoc",
  },
  {
    case: "Bristol Zoo 2002",
    subject: "Gorila 'Romina', 21 años",
    team: "Sharon Redrobe, Jenny Watts, Sheila Crispin",
    note: "Facoemulsificación bilateral + IOL plegable humana estándar",
    refs: [11],
  },
  {
    case: "Hogle Zoo 1990",
    subject: "Gorila 'Gorgeous'",
    team: "Dr. Alan S. Crandall — Universidad de Utah",
    note: "Procedimiento donado por oftalmólogo humano",
  },
]

// =====================
// DATA — V3 EQUINOS
// =====================

const equineHospitals = [
  {
    name: "Hospital de Equinos FES Cuautitlán UNAM",
    location: "Cuautitlán Izcalli, Edomex · Tel 55 5416 1813",
    facts: "15,000 m² · 2 quirófanos (uno dedicado a ortopedia y oftalmología) · grúa para grandes especies",
    equipment: "Rayos X digital, ultrasonido, endoscopio, ondas de choque",
    volume: "~16 pacientes/mes de competencia (Cuarto de Milla, Frisón, PSI, Criollos)",
    isAnchor: true,
  },
  {
    name: "Hospital Equinos Tepetlaoxtoc",
    location: "Camino Real 1, Tepetlaoxtoc, Edomex",
    facts: "28 años de experiencia · certificación CONEVET",
    equipment: "Acreditado FEM y AMMVEE · miembro Texas Equine Veterinary Association · ISO 9001-2000",
    volume: "Privado, candidato secundario para upgrade competitivo",
    isAnchor: false,
  },
  {
    name: "Club Hípico La Silla (Monterrey)",
    location: "Sede CSI5* GNP",
    facts: "Fundadores: Alfonso Romo, Juan Romero Huxley, Guillermo Zambrano",
    equipment: "Vet de planta o referencia",
    volume: "Bolsas del orden de MXN 3.5M en campeonato nacional FEM",
    isAnchor: false,
  },
  {
    name: "Quintas Ecuestres · C.E.A.R. Perote",
    location: "Veracruz · Sede CSI4*-W y CCI3*-S",
    facts: "Sedes de competencias internacionales",
    equipment: "Servicio veterinario referido",
    volume: "Clientes de servicio equino, no de equipo",
    isAnchor: false,
  },
]

const equinePathologies = [
  "Úlceras corneales y queratitis ulcerativa",
  "Uveítis recurrente equina (ERU, 'moon blindness')",
  "Cataratas juveniles y adquiridas",
  "Glaucoma equino",
  "Lesiones por trauma",
  "Microcirugía corneal con flap conjuntival y biomateriales (submucosa porcina, membrana amniótica)",
]

// =====================
// DATA — V4 FUNDACIONES
// =====================

const foundations = [
  {
    name: "Fundación Antonio Haghenbeck I.A.P.",
    program: "'Esterilizamos' — 34,500 cirugías en 2024, >600,000 acumuladas",
    leadership: "Carmela Rivero (Presidenta) · Luis Martín Rocha Méndez (Coord. Médico)",
    site: "Clínica fija Iztapalapa — Av. San Rafael Atlixco 178, capacidad 5,000/año",
    relevance:
      "Aliado óptimo a mediano plazo: capacidad operativa puede absorber jornadas mensuales si crean brazo de cirugías especializadas.",
    refs: [7],
  },
  {
    name: "Milagros Caninos A.C.",
    program: "Santuario para casos de maltrato extremo; 404 perros + 100 gatos residentes",
    leadership: "Patricia 'Paty' Ruiz (Fundadora 2004) · Dr. Osvaldo Vital (Dir. Médico) · Miriam Nieto (Coord.)",
    site: "Xochimilco, CDMX · Primera cirugía plástica reconstructiva canina del mundo (Fresa)",
    relevance:
      "Aliado óptimo a corto plazo: perfil mediático garantiza contenido viral (Pay de Limón, Fresa, Pistache).",
  },
  {
    name: "Agencia de Atención Animal CDMX (AGATAN)",
    program: "Jornada permanente gratuita Chapultepec · Plan Brugada: 100 clínicas vet gratuitas 2025–2026",
    leadership: "Gobierno CDMX",
    site: "Bosque de Chapultepec 2ª sección · 30 clínicas concluidas 2025–2026",
    relevance:
      "Canal potencial de adquisición pública si se materializa. Sujeto a ciclo presupuestal CDMX.",
  },
  {
    name: "Humane World for Animals México",
    program: "Programa Aguascalientes 2024+ · clínica móvil · capacitación esterilización alto volumen",
    leadership: "Antón Aguilar (Dir. Ejecutivo) · Dra. Claudia Edwards · Bárbara Morales",
    site: "Aguascalientes piloto · alianzas IEA, PROESPA",
    relevance:
      "Aliado de incidencia mediática, NO canal directo. Mandato: esterilización masiva y políticas.",
  },
]

const jornadaCosts = [
  { concept: "Logística + venue + transporte equipo", cost: "MXN 50,000–80,000" },
  { concept: "Insumos quirúrgicos (10 cirugías)", cost: "MXN 80,000–120,000" },
  { concept: "Honorarios oftalmólogos voluntarios", cost: "MXN 0 (donados)" },
  { concept: "Marketing + PR", cost: "MXN 30,000–60,000" },
]

// =====================
// DATA — V5 FINANCIAMIENTO
// =====================

const leasingProviders = [
  {
    name: "LeaseMD",
    specialty: "Equipo médico exclusivamente · 60+ proveedores aliados",
    term: "12–60 meses",
    deductible: "100%",
    note: "Caso documentado de microscopio veterinario Zumax 2380 (testimonio Impodent)",
    web: "leasemd.mx",
  },
  {
    name: "LeaseForU",
    specialty: "Equipo médico + autos",
    term: "12–60 meses",
    deductible: "100%",
    note: "Ejemplo público: ultrasonido $300K a 36 meses, renta mensual fija",
    web: "leaseforu.com",
  },
  {
    name: "Mako Leasing",
    specialty: "Médico + tecnológico + maquinaria PYMEs",
    term: "Flexible",
    deductible: "100%",
    note: "Configurable según perfil",
    web: "mako.mx",
  },
  {
    name: "Camelia",
    specialty: "Equipo médico + tecnología + maquinaria",
    term: "12–48 meses",
    deductible: "100%",
    note: "Tasa: TIIE + spread",
    web: "camelia.la",
  },
  {
    name: "Abbe",
    specialty: "Equipo médico (estética, oftálmica, gastro) · 8+ años, 300+ médicos",
    term: "Flexible",
    deductible: "100%",
    note: "Especialización en oftalmología",
    web: "abbe.com.mx",
  },
  {
    name: "Prolife Medica Leasing",
    specialty: "Equipo médico",
    term: "Flexible",
    deductible: "100%",
    note: "Sin valor residual obligatorio",
    web: "prolife.com.mx",
  },
]

const roiTable = [
  { concept: "Ingreso 8 cirugías × MXN 22,000", monthly: "MXN 176,000", annual: "MXN 2,112,000", highlight: false },
  { concept: "Costos variables (insumos + IOL + anestesia)", monthly: "(MXN 64,000)", annual: "(MXN 768,000)", highlight: false },
  { concept: "Renta arrendamiento M220 F12 (48m, est.)", monthly: "(MXN 32,000)", annual: "(MXN 384,000)", highlight: false },
  { concept: "Margen operativo (antes ISR)", monthly: "MXN 80,000", annual: "MXN 960,000", highlight: true },
  { concept: "Ahorro fiscal por deducibilidad (~30% ISR)", monthly: "MXN 9,600", annual: "MXN 115,200", highlight: false },
  { concept: "Margen efectivo", monthly: "MXN 89,600", annual: "MXN 1,075,200", highlight: true },
]

// =====================
// DATA — RECOMENDACIONES
// =====================

const phasePlan = [
  {
    phase: "Fase 1",
    period: "0–6 meses",
    title: "Construcción de plataforma y de marca",
    color: "amber",
    actions: [
      {
        title: "Patrocinio platinum Congreso SOMOVE 2026",
        budget: "MXN 200K–400K",
        benchmark: "≥10 oftalmólogos asistentes · ≥3 leads cualificados que conviertan a cotización en 90 días",
        description: "Co-organizar wet-lab de facoemulsificación con 1 unidad M220 F12 de demostración",
      },
      {
        title: "Lanzar 'Calculadora de ROI COINDISSA-Leica'",
        budget: "Desarrollo web",
        benchmark: "≥30 cotizaciones generadas en 90 días",
        description: "Simulador de leasing en alianza con LeaseMD/LeaseForU",
      },
      {
        title: "Replicar ACVO-SAVES como 'Examen Oftalmológico Veterinario de Servicio México'",
        budget: "Anual mayo",
        benchmark: "50–100 exámenes piloto año 1 · 5–8 ciudades año 2",
        description: "Alianza SOMOVE + Cruz Roja Mexicana + SEDENA (perros K9)",
      },
    ],
  },
  {
    phase: "Fase 2",
    period: "6–18 meses",
    title: "Anclas institucionales",
    color: "sky",
    actions: [
      {
        title: "Demos en sitio en 3 anclas seleccionadas",
        budget: "Logística por demo",
        benchmark: "≥1 venta en cada vertical antes de mes 18",
        description:
          "(a) Hospital Equinos FES Cuautitlán UNAM — M220 F12 con adaptador equino · (b) CIMBA Guadalajara — M530 OHX refurbished + M220 F12 · (c) Animal Home / Delta / Oftalvet — upgrade competitivo",
      },
      {
        title: "Patrocinar AMMVEE 2027 + AZCARM 2026/2027",
        budget: "<MXN 250K stand AMMVEE · <MXN 200K AZCARM",
        benchmark: "≥3 leads cualificados por congreso",
        description: "Expositor principal del segmento; audiencia oficialmente proyectada hasta 1,500 MVZ equinos en AMMVEE",
      },
      {
        title: "Residencia COINDISSA-Leica de Microcirugía Ocular",
        budget: "USD ~45,000 inicial (modelo Penn State)",
        benchmark: "2 residentes/año entrenados · 1 publicación científica/año",
        description: "Co-crear con FMVZ-UNAM o La Salle Bajío",
      },
    ],
  },
  {
    phase: "Fase 3",
    period: "18–36 meses",
    title: "Categoría de impacto",
    color: "rose",
    actions: [
      {
        title: "Jornada COINDISSA-Leica de Cirugía Ocular Veterinaria Gratuita",
        budget: "MXN 200K–260K por jornada",
        benchmark: "≥10 cirugías gratuitas/año · cobertura ≥5 medios nacionales · valor PR estimado >MXN 5M",
        description: "Alianza con Milagros Caninos A.C. y SOMOVE",
      },
      {
        title: "Primer caso documentado de cataratas + IOL en zoológico mexicano",
        budget: "Logística + insumos donados",
        benchmark: "Caso publicado en Vet Ophthalmol o J Zoo Wildl Med",
        description: "Gorila o jaguar — CIMBA Guadalajara o Chapultepec (Africam si BUAP completa hospital). Modelo Bristol 2002 / Akron 2017",
      },
    ],
  },
]

const thresholds = [
  {
    trigger: "SOMOVE >50 miembros activos antes del mes 18",
    response: "Escalar wet-labs a 2/año",
    type: "growth",
  },
  {
    trigger: "CIMBA o Chapultepec compran microscopio de la competencia",
    response: "Pivotear inmediatamente a Africam/BUAP como segunda opción zoo",
    type: "defensive",
  },
  {
    trigger: "Arrendamiento puro privado se vuelve menos competitivo (TIIE >12%)",
    response: "Explorar línea NAFIN-banca comercial con garantía 50%",
    type: "defensive",
  },
  {
    trigger: "Ticket promedio cirugía cataratas >MXN 30,000/ojo sostenidamente",
    response: "Migrar de 'convencer cirujano' a 'captar demanda' — publicidad al dueño de mascota premium",
    type: "opportunity",
  },
]

const caveats = [
  {
    title: "Precios Leica M220 F12 y M530 OHX no son públicos",
    body:
      "Los rangos USD 35,000–80,000 (M220) y USD 250,000–450,000 (M530) son estimaciones de industria (Soma Tech: refurbished 'hasta 50% por debajo de OEM'). Deben confirmarse contra cotización oficial COINDISSA antes de cualquier presentación al cliente.",
  },
  {
    title: "Tasas de arrendamiento puro no son públicas",
    body:
      "La estimación de MXN 30,000–35,000/mes para activo de MXN 1.2M a 48 meses es referencial. Cotizar caso por caso con LeaseMD / LeaseForU / Camelia.",
  },
  {
    title: "Precios cirugía cataratas perro en México",
    body:
      "Rangos públicos MXN 15,000–26,000 por dos ojos (Wamiz, Animal Home). El modelo ROI usa MXN 22,000/ojo como promedio razonable, pero la práctica concreta puede variar ±30%.",
  },
  {
    title: "Sin precedente público de cirugía intraocular con microscopio en zoo mexicano",
    body:
      "Es a la vez oportunidad (primer caso documentado) e incertidumbre (no hay benchmark local de viabilidad operativa). Sí existe internacional: Akron 2017, Bristol 2002, Hogle 1990.",
  },
  {
    title: "Dr. Fernando Gual Sill (SEDEMA) políticamente cuestionado",
    body:
      "Desde junio 2025, protestas pidiendo destitución por presunta facilitación de tráfico de fauna silvestre. Cualquier convenio con Chapultepec debe firmarse con la Dirección del Hospital (Lascuraín), no con el nivel político.",
  },
  {
    title: "Convenio BUAP–Africam Safari (2015) suspendido",
    body:
      "Falta de presupuesto. No asumir que Africam tendrá quirófano propio en el mediano plazo. Africam depende de FMVZ-BUAP para casos quirúrgicos complejos.",
  },
  {
    title: "'Patitas de Amor Monterrey' no se confirma como organización mexicana",
    body:
      "Varias fuentes parecen confundirla con organizaciones de otros países LATAM. No usar como aliado en pitch sin verificación directa.",
  },
  {
    title: "AMMVEE / AMMVEPE / SOMOVE / AZCARM cambian fechas y sedes",
    body:
      "Confirmar fechas y tarifas exactas vía sitios oficiales antes de comprometer presupuesto de patrocinio. La afluencia '1,500 personas' es cifra oficial Querétaro 2016; años recientes ~700 (Boca del Río 2017).",
  },
  {
    title: "Plan Brugada '100 clínicas vet gratuitas CDMX' (2025–2026)",
    body:
      "Proyecto político en ejecución temprana. Su materialización completa es incierta y depende del ciclo presupuestal CDMX. Canal potencial de adquisición pública si se materializa.",
  },
]

// =====================
// NAV LINKS
// =====================

const navLinks = [
  { href: "#hallazgos", label: "Hallazgos" },
  { href: "#v1", label: "V1 · Paradigma" },
  { href: "#v2", label: "V2 · Zoológicos" },
  { href: "#v3", label: "V3 · Equinos" },
  { href: "#v4", label: "V4 · Fundaciones" },
  { href: "#v5", label: "V5 · Financiamiento" },
  { href: "#plan", label: "Plan" },
  { href: "#caveats", label: "Caveats" },
]

// Color helpers per vertical
const verticalAccent: Record<string, { text: string; bg: string; ring: string; border: string }> = {
  amber: {
    text: "text-amber-400",
    bg: "bg-amber-400/10",
    ring: "ring-amber-400/20",
    border: "border-l-amber-400",
  },
  sky: {
    text: "text-sky-400",
    bg: "bg-sky-400/10",
    ring: "ring-sky-400/20",
    border: "border-l-sky-400",
  },
  emerald: {
    text: "text-emerald-400",
    bg: "bg-emerald-400/10",
    ring: "ring-emerald-400/20",
    border: "border-l-emerald-400",
  },
  rose: {
    text: "text-rose-400",
    bg: "bg-rose-400/10",
    ring: "ring-rose-400/20",
    border: "border-l-rose-400",
  },
  violet: {
    text: "text-violet-400",
    bg: "bg-violet-400/10",
    ring: "ring-violet-400/20",
    border: "border-l-violet-400",
  },
}

// =====================
// PAGE COMPONENT
// =====================

export default function Fase2Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Volver a Fase 1</span>
            <span className="sm:hidden">Fase 1</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs lg:text-sm text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-slate-400">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-slate-950 border-slate-800">
                <div className="flex flex-col gap-6 mt-8">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-lg text-slate-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="min-h-[80vh] flex items-center justify-center relative bg-slate-950 pt-12 pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgba(51,65,85,0.2)_1px,_transparent_0)] bg-[length:32px_32px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(251,191,36,0.08)_0%,_transparent_60%)]" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-20">
          <div className="flex items-center gap-2 mb-6">
            <Badge className="bg-amber-400/10 text-amber-400 hover:bg-amber-400/20 border-amber-400/20">
              FASE 2 · INVESTIGACIÓN DE MERCADO
            </Badge>
            <Badge variant="outline" className="border-slate-700 text-slate-400">
              Marzo 2026
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance">
            Cinco verticales estratégicas. <span className="text-amber-400">Un mismo argumento clínico.</span>
          </h1>

          <p className="text-base md:text-xl text-slate-300 max-w-3xl leading-relaxed mt-8">
            El problema en el segmento veterinario premium no es vender el microscopio, es{" "}
            <span className="text-white font-semibold">entrenar al cirujano</span>. La conversión
            depende de exposición durante residencia, no de costo. Y el verdadero detonador es que
            los oftalmólogos diplomados de CLOVE / ACVO ya no pueden facturar facoemulsificación
            premium sin microscopio dedicado.
          </p>

          {/* TL;DR cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            <Card className="bg-slate-800/50 border-slate-700/50 hover:border-amber-400/40 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Network className="h-4 w-4 text-amber-400" />
                  <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
                    Nicho real
                  </span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Apenas <span className="text-white font-semibold">≈8–15 oftalmólogos</span>{" "}
                  veterinarios mexicanos hacen facoemulsificación. El resto opera con lupas
                  Galileanas. La brecha es la oportunidad — atacar con educación y wet-labs, no con
                  cold calling.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50 hover:border-sky-400/40 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Trees className="h-4 w-4 text-sky-400" />
                  <span className="text-xs uppercase tracking-wider text-sky-400 font-semibold">
                    Anclas de prestigio
                  </span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Zoológicos y hospitales equinos son <span className="text-white font-semibold">1–3 unidades cada uno</span>, no mercado de volumen.
                  Pero sí <span className="text-white font-semibold">anclas de marca</span> y casos PR. CIMBA Guadalajara y FES Cuautitlán
                  son los pilotos naturales.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50 hover:border-emerald-400/40 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                    El detonador real
                  </span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  ROI a 48 meses con 4 cirugías/día × 2 días/mes a MXN 18,000–26,000/ojo paga el
                  M220 F12. Pero la estrategia ganadora es{" "}
                  <span className="text-white font-semibold">
                    jornada quirúrgica gratuita + wet-lab + leasing puro deducible
                  </span>
                  , no descuentos.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-12">
            <Button
              asChild
              className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-semibold text-lg px-8 py-6 rounded-lg hover:from-amber-400 hover:to-amber-500 shadow-lg shadow-amber-500/20 h-auto"
            >
              <a href="#hallazgos">
                Ver los 6 hallazgos clave <ArrowRight className="ml-2 h-5 w-5 inline" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full sm:w-auto border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800 hover:text-white text-lg px-8 py-6 rounded-lg h-auto"
            >
              <a href="#plan">Ir al plan por fases</a>
            </Button>
          </div>
        </div>
      </section>

      {/* KEY FINDINGS */}
      <section id="hallazgos" className="py-20 md:py-28 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
              Hallazgos clave
            </span>
            <Separator className="bg-slate-700/50 flex-1 max-w-[100px]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            Seis verdades que reordenan la estrategia comercial.
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed mt-6 max-w-3xl">
            La investigación de Fase 2 confirma lo que Fase 1 sugería y agrega seis hallazgos que
            cambian las prioridades de inversión, venue y mensaje.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {keyFindings.map((finding, idx) => {
              const accent = verticalAccent[finding.color]
              const Icon = finding.icon
              return (
                <Card
                  key={idx}
                  className="bg-slate-800/50 border-slate-700/50 hover:border-slate-600 transition-all hover:translate-y-[-2px]"
                >
                  <CardHeader>
                    <div className="flex items-start gap-3">
                      <div className={`p-2.5 rounded-lg ${accent.bg} shrink-0`}>
                        <Icon className={`h-5 w-5 ${accent.text}`} />
                      </div>
                      <CardTitle className="text-base text-white leading-snug">
                        {finding.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {finding.body}
                      {finding.refs?.map((r) => (
                        <SourceRef key={r} number={r} />
                      ))}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* VERTICAL 1: PARADIGMA */}
      <section id="v1" className="py-20 md:py-28 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(251,191,36,0.06)_0%,_transparent_50%)]" />
        <div className="relative max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-400/10 ring-1 ring-amber-400/30">
              <GraduationCap className="h-6 w-6 text-amber-400" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
                Vertical 01
              </div>
              <div className="text-sm text-slate-400">Cambio de paradigma</div>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            Lupas → microscopio. El problema no es vender — es entrenar.
          </h2>

          <p className="text-lg text-slate-300 leading-relaxed mt-6 max-w-4xl">
            Las lupas (head-mounted, 2.5×–4.5×) bastan para párpados, conjuntiva y vía
            nasolagrimal. Pero <span className="text-white font-semibold">son inadecuadas para cirugía
              corneal, intraocular y vitreorretinal</span>. Gelatt lo establece como axioma en el texto de referencia:
            el microscopio operatorio es indispensable para cirugías intraoculares en todas las
            especies<SourceRef number={3} />. El cambio, sin embargo, no se da por convencimiento
            técnico individual sino por <span className="text-amber-400 font-semibold">exposición durante residencia</span>
            <SourceRef number={1} /><SourceRef number={2} />.
          </p>

          {/* Adoption Models */}
          <h3 className="text-xl md:text-2xl font-semibold text-white mt-16 mb-2">
            Tres modelos documentados de adopción
          </h3>
          <p className="text-sm text-slate-400 mb-8">
            Casos de réplica directa para el contexto mexicano
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {adoptionModels.map((model, idx) => (
              <Card key={idx} className="bg-slate-800/50 border-slate-700/50 flex flex-col">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <FlaskConical className="h-4 w-4 text-amber-400" />
                    <Badge className="bg-amber-400/10 text-amber-400 hover:bg-amber-400/20 text-xs">
                      {model.period}
                    </Badge>
                  </div>
                  <CardTitle className="text-base text-white leading-snug">{model.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-sm text-slate-300 leading-relaxed flex-1">
                    {model.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-slate-700/50">
                    <div className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                      Resultado
                    </div>
                    <div className="text-sm text-amber-400 font-medium">
                      {model.impact}
                      {model.refs?.map((r) => (
                        <SourceRef key={r} number={r} />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* SOMOVE Directive */}
          <h3 className="text-xl md:text-2xl font-semibold text-white mt-16 mb-2">
            SOMOVE — el filtro institucional
          </h3>
          <p className="text-sm text-slate-400 mb-8 max-w-3xl">
            Es el único punto de contacto institucional para el universo total de oftalmólogos
            veterinarios mexicanos certificables. Cualquier penetración pasa por aquí y por CLOVE
            (primer congreso de diplomados realizado en Morelia).
          </p>

          <Card className="bg-slate-800/50 border-slate-700/50">
            <CardContent className="p-6">
              <div className="text-xs uppercase tracking-wider text-amber-400 font-semibold mb-4">
                Mesa Directiva SOMOVE
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                {somoveDirective.map((member, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 pb-4 border-b border-slate-700/50 last:border-0 md:last:border-0 md:[&:nth-last-child(2)]:border-0"
                  >
                    <div className="p-2 rounded-md bg-slate-700/30 shrink-0">
                      <Award className="h-4 w-4 text-amber-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-white text-sm">{member.name}</div>
                      <div className="text-xs text-amber-400 mt-0.5">{member.role}</div>
                      <div className="text-xs text-slate-400 mt-1">{member.clinic}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* V1 Implications */}
          <Card className="mt-12 bg-slate-800/50 border-slate-700/50 border-l-4 border-l-amber-400">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Target className="h-5 w-5 text-amber-400" />
                <h3 className="text-lg font-semibold text-white">
                  Implicaciones para COINDISSA — Vertical 1
                </h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">No vender por contacto frío.</span>{" "}
                    Es un mercado de relaciones — patrocinar SOMOVE como platinum del próximo
                    congreso anual.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">Patrocinar wet-labs anuales</span>{" "}
                    con cabezas porcinas/ovinas (modelo Sudan 2002) + M220 F12 + facoemulsificador.
                    Costo logístico MXN 80K–150K · beneficio: 8–15 cirujanos entrenados/año.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">
                      Co-crear &quot;Residencia COINDISSA-Leica de Microcirugía Ocular&quot;
                    </span>{" "}
                    con FMVZ-UNAM o Universidad La Salle México (modelo Pantanelli/Penn State, USD
                    ~45K inicial)<SourceRef number={5} />.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">Replicar ACVO-SAVES en México</span>:
                    100–300 exámenes oculares gratuitos anuales a perros guía y K9 de Cruz Roja
                    Mexicana en mayo, con cobertura mediática nacional<SourceRef number={6} />.
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* VERTICAL 2: ZOOLÓGICOS */}
      <section id="v2" className="py-20 md:py-28 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(56,189,248,0.06)_0%,_transparent_50%)]" />
        <div className="relative max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-sky-400/10 ring-1 ring-sky-400/30">
              <Trees className="h-6 w-6 text-sky-400" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-sky-400 font-semibold">
                Vertical 02
              </div>
              <div className="text-sm text-slate-400">Veterinaria zoológica y fauna silvestre</div>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            No es mercado de volumen. Es vitrina de marca.
          </h2>

          <p className="text-lg text-slate-300 leading-relaxed mt-6 max-w-4xl">
            AZCARM (~100 instituciones, presidente Ernesto Zazueta Zazueta) es la rectora. XLIII
            Congreso Nacional en Zoológico Guadalajara (oct 2025). El subsector tiene{" "}
            <span className="text-sky-400 font-semibold">3–5 unidades potenciales a 5 años</span>, pero
            cada caso es PR nacional.
          </p>

          {/* Zoo institutions table */}
          <h3 className="text-xl md:text-2xl font-semibold text-white mt-16 mb-2">
            Instituciones target y capacidad quirúrgica
          </h3>
          <p className="text-sm text-slate-400 mb-8">
            Ordenadas por probabilidad realista de cierre
          </p>

          <div className="space-y-4">
            {zooInstitutions.map((inst, idx) => {
              const priorityStyles = {
                primary: "border-l-emerald-400",
                secondary: "border-l-amber-400",
                tertiary: "border-l-slate-500",
              }
              const priorityBadge = {
                primary: { text: "Cliente más probable", color: "bg-emerald-400/10 text-emerald-400" },
                secondary: { text: "Vía licitación", color: "bg-amber-400/10 text-amber-400" },
                tertiary: { text: "Backup / Verificar", color: "bg-slate-700/50 text-slate-300" },
              }
              return (
                <Card
                  key={idx}
                  className={`bg-slate-800/50 border-slate-700/50 border-l-4 ${priorityStyles[inst.priority as keyof typeof priorityStyles]}`}
                >
                  <CardContent className="p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h4 className="text-lg font-semibold text-white">{inst.name}</h4>
                        <div className="text-xs text-slate-400 mt-1">{inst.type}</div>
                      </div>
                      <Badge
                        className={`${priorityBadge[inst.priority as keyof typeof priorityBadge].color} hover:opacity-90 text-xs`}
                      >
                        {priorityBadge[inst.priority as keyof typeof priorityBadge].text}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                          Liderazgo
                        </div>
                        <div className="text-slate-200">{inst.leader}</div>
                      </div>
                      <div>
                        <div className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                          Inversión / Capacidad
                        </div>
                        <div className="text-slate-200">
                          {inst.investment}
                          {inst.refs?.map((r) => (
                            <SourceRef key={r} number={r} />
                          ))}
                        </div>
                      </div>
                      <div className="md:col-span-2">
                        <div className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                          Capacidades clínicas
                        </div>
                        <div className="text-slate-300">{inst.capability}</div>
                      </div>
                      <div className="md:col-span-2 pt-3 border-t border-slate-700/50">
                        <div className="text-xs uppercase tracking-wider text-sky-400 mb-1">
                          Fit estratégico
                        </div>
                        <div className="text-slate-200">{inst.fit}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Intl precedents */}
          <h3 className="text-xl md:text-2xl font-semibold text-white mt-16 mb-2">
            Precedente internacional · ningún caso en México
          </h3>
          <p className="text-sm text-slate-400 mb-8 max-w-3xl">
            No se encontró ningún caso público documentado de facoemulsificación con IOL en
            zoológico mexicano. La oportunidad de PR de &quot;primer caso&quot; está disponible.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {intlPrecedents.map((p, idx) => (
              <Card
                key={idx}
                className="bg-slate-800/50 border-slate-700/50 hover:border-sky-400/40 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="h-4 w-4 text-sky-400" />
                    <span className="text-sm font-semibold text-sky-400">{p.case}</span>
                  </div>
                  <div className="text-base text-white font-semibold mb-2">{p.subject}</div>
                  <div className="text-xs text-slate-400 mb-3">{p.team}</div>
                  <div className="text-sm text-slate-300 leading-relaxed pt-3 border-t border-slate-700/50">
                    {p.note}
                    {p.refs?.map((r) => (
                      <SourceRef key={r} number={r} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* V2 Implications */}
          <Card className="mt-12 bg-slate-800/50 border-slate-700/50 border-l-4 border-l-sky-400">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Target className="h-5 w-5 text-sky-400" />
                <h3 className="text-lg font-semibold text-white">
                  Implicaciones para COINDISSA — Vertical 2
                </h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">CIMBA Guadalajara</span> es el único
                    zoológico mexicano que actualmente puede absorber un M220 F12 (USD 35K–80K) o
                    un M530 OHX refurbished. Segundo target: Chapultepec vía licitación SEDEMA.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    El valor estratégico es <span className="font-semibold text-white">&quot;case-of-record&quot;
                    para PR</span> — orquestar la primera cataract surgery + IOL en gorila o jaguar
                    mexicano como evento de marca con cobertura nacional.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">Patrocinar AZCARM 2026/2027</span>{" "}
                    como expositor con M220 F12 demo: stand &lt;MXN 200K, audiencia de 100
                    directivos de zoo y biólogos clínicos.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    Aliarse con <span className="font-semibold text-white">FMVZ-UNAM Hospital
                    Fauna Silvestre</span> (Tel 55 5622 5942) como hub de entrenamiento y casos
                    referidos.
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* VERTICAL 3: EQUINOS */}
      <section id="v3" className="py-20 md:py-28 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(52,211,153,0.06)_0%,_transparent_50%)]" />
        <div className="relative max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-emerald-400/10 ring-1 ring-emerald-400/30">
              <Stethoscope className="h-6 w-6 text-emerald-400" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
                Vertical 03
              </div>
              <div className="text-sm text-slate-400">Equinos y animales de producción</div>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            Hospital Equinos UNAM ya tiene quirófano de oftalmología. Falta el microscopio.
          </h2>

          <p className="text-lg text-slate-300 leading-relaxed mt-6 max-w-4xl">
            La <span className="text-white font-semibold">FEM afilia 130 clubes en 18 estados</span>;
            el Longines Global Champions Tour reparte &gt;€36M en bolsa global<SourceRef number={14} />.
            En México, la gremial es <span className="text-emerald-400 font-semibold">AMMVEE</span>,
            con alianza formal con SOMOVE (abril 2024) y proyecciones de afluencia oficial hasta
            1,500 asistentes<SourceRef number={10} />.
          </p>

          {/* KPI strip equino */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4">
                <div className="text-2xl md:text-3xl font-bold text-emerald-400">130</div>
                <div className="text-xs text-slate-400 mt-1">Clubes FEM en 18 estados</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4">
                <div className="text-2xl md:text-3xl font-bold text-emerald-400">~400</div>
                <div className="text-xs text-slate-400 mt-1">Polistas (Federación Mex. Polo)</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4">
                <div className="text-2xl md:text-3xl font-bold text-emerald-400">MXN 35–70K</div>
                <div className="text-xs text-slate-400 mt-1">Ticket facoemulsificación equina/ojo (referencia intl.)</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4">
                <div className="text-2xl md:text-3xl font-bold text-emerald-400">MXN 500K–10M+</div>
                <div className="text-xs text-slate-400 mt-1">Valor por caballo de competencia</div>
              </CardContent>
            </Card>
          </div>

          {/* Hospitals */}
          <h3 className="text-xl md:text-2xl font-semibold text-white mt-16 mb-2">
            Hospitales equinos relevantes
          </h3>
          <p className="text-sm text-slate-400 mb-8">
            Cliente ancla destacado en verde
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {equineHospitals.map((h, idx) => (
              <Card
                key={idx}
                className={`bg-slate-800/50 border-slate-700/50 ${
                  h.isAnchor ? "border-l-4 border-l-emerald-400 ring-1 ring-emerald-400/20" : ""
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h4 className="text-base font-semibold text-white leading-snug">{h.name}</h4>
                    {h.isAnchor && (
                      <Badge className="bg-emerald-400/10 text-emerald-400 hover:bg-emerald-400/20 text-xs shrink-0">
                        Cliente ancla
                      </Badge>
                    )}
                  </div>
                  <div className="text-xs text-slate-400 mb-4">{h.location}</div>
                  <div className="space-y-3 text-sm">
                    <div>
                      <div className="text-xs uppercase tracking-wider text-slate-500 mb-0.5">
                        Capacidad
                      </div>
                      <div className="text-slate-200">{h.facts}</div>
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-slate-500 mb-0.5">
                        Equipo
                      </div>
                      <div className="text-slate-300">{h.equipment}</div>
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-slate-500 mb-0.5">
                        Volumen / Perfil
                      </div>
                      <div className="text-slate-300">{h.volume}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pathologies */}
          <h3 className="text-xl md:text-2xl font-semibold text-white mt-16 mb-2">
            Patologías oftálmicas equinas que requieren microscopio
          </h3>
          <p className="text-sm text-slate-400 mb-8">
            Bibliografía Ocularvet: &quot;debe realizarse por oftalmólogo veterinario con experiencia,
            siempre bajo microscopio quirúrgico&quot;
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {equinePathologies.map((path, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50"
              >
                <Microscope className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200">{path}</span>
              </div>
            ))}
          </div>

          {/* Animales de producción */}
          <Card className="mt-12 bg-slate-800/30 border-slate-700/50">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="h-4 w-4 text-amber-400" />
                <h3 className="text-base font-semibold text-white">
                  Animales de producción · no es target prioritario para microscopios quirúrgicos
                </h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Transferencia embrionaria bovina (TE) — USD 96–238 por transferencia<SourceRef number={13} /> — y bisección de
                embriones usan <span className="text-white font-semibold">estereomicroscopios de
                laboratorio (Leica M-series investigación), no quirúrgicos M220/M530</span>. Tec
                de Monterrey CAETEC (Querétaro) hace TE con semen sexado. El segmento sí es target
                para otra línea de Leica.
              </p>
            </CardContent>
          </Card>

          {/* V3 Implications */}
          <Card className="mt-12 bg-slate-800/50 border-slate-700/50 border-l-4 border-l-emerald-400">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Target className="h-5 w-5 text-emerald-400" />
                <h3 className="text-lg font-semibold text-white">
                  Implicaciones para COINDISSA — Vertical 3
                </h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">
                      Cliente ancla #1: Hospital de Equinos FES Cuautitlán UNAM
                    </span>{" "}
                    — proponer demo de M220 F12 con adaptador de distancia de trabajo larga para
                    globo equino.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">
                      Patrocinar AMMVEE Congreso Anual
                    </span>{" "}
                    como expositor con stand dedicado · costo &lt;MXN 250K · audiencia oficialmente
                    proyectada hasta 1,500 MVZ equinos.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    Construir referencia conjunta{" "}
                    <span className="font-semibold text-white">SOMOVE × AMMVEE × COINDISSA</span>{" "}
                    (alianza ya formalizada abril 2024) para curso de oftalmología equina con
                    wet-lab.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">Mensaje al dueño-criador</span>:
                    caballo de salto/polo lesionado en ojo con tratamiento subóptimo = pérdida
                    total. Cirugía con microscopio = recuperación funcional. ROI del cliente
                    final, no del veterinario.
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* VERTICAL 4: FUNDACIONES */}
      <section id="v4" className="py-20 md:py-28 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(251,113,133,0.06)_0%,_transparent_50%)]" />
        <div className="relative max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-rose-400/10 ring-1 ring-rose-400/30">
              <HeartHandshake className="h-6 w-6 text-rose-400" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-rose-400 font-semibold">
                Vertical 04
              </div>
              <div className="text-sm text-slate-400">Fundaciones, campañas y alianzas</div>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            No hay un solo programa estructurado de cirugía ocular veterinaria gratuita en México.
          </h2>

          <p className="text-lg text-slate-300 leading-relaxed mt-6 max-w-4xl">
            La búsqueda fue exhaustiva. <span className="text-white font-semibold">Cero precedente</span>{" "}
            en México o LATAM. Las jornadas mexicanas existentes (Ver por México, Fundación Elena
            Barraquer, Facoextrema) son de cirugía <span className="italic">humana</span>. Esto es
            ownership de categoría disponible.
          </p>

          {/* Foundations */}
          <h3 className="text-xl md:text-2xl font-semibold text-white mt-16 mb-2">
            Fundaciones operadoras
          </h3>
          <p className="text-sm text-slate-400 mb-8">
            Cuatro perfiles, dos roles distintos: aliado de marca vs. canal de incidencia mediática
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {foundations.map((f, idx) => (
              <Card key={idx} className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-rose-400/10 shrink-0">
                      <Building2 className="h-4 w-4 text-rose-400" />
                    </div>
                    <h4 className="text-base font-semibold text-white leading-snug">{f.name}</h4>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div>
                      <div className="text-xs uppercase tracking-wider text-slate-500 mb-0.5">
                        Programa
                      </div>
                      <div className="text-slate-200">
                        {f.program}
                        {f.refs?.map((r) => (
                          <SourceRef key={r} number={r} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-slate-500 mb-0.5">
                        Liderazgo
                      </div>
                      <div className="text-slate-300">{f.leadership}</div>
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-slate-500 mb-0.5">
                        Operación
                      </div>
                      <div className="text-slate-300">{f.site}</div>
                    </div>
                    <div className="pt-3 border-t border-slate-700/50">
                      <div className="text-xs uppercase tracking-wider text-rose-400 mb-0.5">
                        Relevancia comercial
                      </div>
                      <div className="text-slate-200">{f.relevance}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Jornada cost model */}
          <h3 className="text-xl md:text-2xl font-semibold text-white mt-16 mb-2">
            Modelo de costos · una jornada de ~10 cirugías
          </h3>
          <p className="text-sm text-slate-400 mb-8 max-w-3xl">
            La estructura financiera de la &quot;Jornada COINDISSA-Leica de Cirugía Ocular Veterinaria
            Gratuita&quot;
          </p>

          <Card className="bg-slate-800/50 border-slate-700/50 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-800/80 border-b border-slate-700">
                  <th className="px-6 py-4 text-left text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    Concepto
                  </th>
                  <th className="px-6 py-4 text-right text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    Costo
                  </th>
                </tr>
              </thead>
              <tbody>
                {jornadaCosts.map((row, idx) => (
                  <tr key={idx} className="border-b border-slate-700/50">
                    <td className="px-6 py-4 text-sm text-slate-300">{row.concept}</td>
                    <td className="px-6 py-4 text-sm text-slate-200 text-right font-mono">
                      {row.cost}
                    </td>
                  </tr>
                ))}
                <tr className="bg-rose-400/5">
                  <td className="px-6 py-4 text-sm font-semibold text-white">
                    Total por jornada (~10 cirugías)
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-rose-400 text-right font-mono">
                    MXN 160,000–260,000
                  </td>
                </tr>
              </tbody>
            </table>
          </Card>

          {/* V4 Implications */}
          <Card className="mt-12 bg-slate-800/50 border-slate-700/50 border-l-4 border-l-rose-400">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Target className="h-5 w-5 text-rose-400" />
                <h3 className="text-lg font-semibold text-white">
                  Implicaciones para COINDISSA — Vertical 4
                </h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">
                      No hay precedente — la oportunidad es ownership de categoría
                    </span>
                    . Ser la primera marca en lanzar &quot;Jornadas de Cirugía Ocular Veterinaria
                    Gratuita&quot; en México.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">
                      Aliado óptimo corto plazo: Milagros Caninos A.C.
                    </span>{" "}
                    Perfil mediático probado (Pay de Limón, Fresa, Pistache) garantiza contenido
                    viral.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">
                      Aliado óptimo mediano plazo: Fundación Antonio Haghenbeck
                    </span>
                    . Capacidad operativa (clínica Iztapalapa, 5,000 procedimientos/año) puede
                    absorber jornadas mensuales si crean brazo de cirugías especializadas
                    <SourceRef number={7} />.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">
                      Replicar SAVES en México
                    </span>{" "}
                    — &quot;Examen Oftalmológico Anual de Animal de Servicio México&quot; en mayo,
                    coordinado por SOMOVE + COINDISSA, con respaldo de Cruz Roja Mexicana y SEDENA
                    (perros K9)<SourceRef number={6} />.
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* VERTICAL 5: FINANCIAMIENTO */}
      <section id="v5" className="py-20 md:py-28 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(167,139,250,0.06)_0%,_transparent_50%)]" />
        <div className="relative max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-violet-400/10 ring-1 ring-violet-400/30">
              <Calculator className="h-6 w-6 text-violet-400" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-violet-400 font-semibold">
                Vertical 05
              </div>
              <div className="text-sm text-slate-400">Financiamiento y batch surgery</div>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            El microscopio no es un gasto. Es un canal de ingresos con margen 60%+.
          </h2>

          <p className="text-lg text-slate-300 leading-relaxed mt-6 max-w-4xl">
            Punto de equilibrio:{" "}
            <span className="text-violet-400 font-semibold">2.3 cirugías/mes cubren la renta</span>.
            Margen variable mensual de 8 cirugías = MXN 112,000 vs renta estimada MXN 30K–35K.
            Cobertura 3.2× a 3.7×.
          </p>

          {/* Leasing table */}
          <h3 className="text-xl md:text-2xl font-semibold text-white mt-16 mb-2">
            Arrendadoras especializadas en México
          </h3>
          <p className="text-sm text-slate-400 mb-8">
            Las seis principales — todas con deducibilidad 100% del arrendamiento puro
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {leasingProviders.map((p, idx) => (
              <Card
                key={idx}
                className="bg-slate-800/50 border-slate-700/50 hover:border-violet-400/40 transition-colors"
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h4 className="text-base font-semibold text-white">{p.name}</h4>
                    <Badge
                      variant="outline"
                      className="border-violet-400/30 text-violet-400 bg-violet-400/5 text-xs shrink-0"
                    >
                      {p.web}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400 mb-3">{p.specialty}</p>
                  <div className="grid grid-cols-2 gap-3 text-xs mb-3">
                    <div>
                      <div className="text-slate-500 uppercase tracking-wider mb-0.5">Plazo</div>
                      <div className="text-slate-200">{p.term}</div>
                    </div>
                    <div>
                      <div className="text-slate-500 uppercase tracking-wider mb-0.5">
                        Deducible ISR
                      </div>
                      <div className="text-emerald-400 font-semibold">{p.deductible}</div>
                    </div>
                  </div>
                  <div className="text-xs text-slate-300 pt-3 border-t border-slate-700/50 italic">
                    {p.note}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-8 bg-slate-800/30 border-slate-700/50">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white mb-2">NAFIN no presta directo</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Es <span className="text-white font-semibold">garante</span>: respalda
                    parcialmente créditos PYME otorgados por banca comercial (Santander, BBVA,
                    Banorte, BanBajío). Requisitos: PYME formal, ≥2 años de operación, buró sano. En
                    2024 canalizó &gt;MXN 850,000M a PYMEs. Aplica para equipo médico veterinario si
                    la PYME es formal. <span className="text-amber-400">El camino más realista para
                    un veterinario es arrendamiento puro privado a 36–48m.</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Batch surgery model */}
          <h3 className="text-xl md:text-2xl font-semibold text-white mt-16 mb-2">
            Modelo &quot;Cataract Surgery Day&quot; · realismo operativo
          </h3>
          <p className="text-sm text-slate-400 mb-8 max-w-3xl">
            En medicina humana, Facoextrema rompió récord IMSS de 200 cirugías en 3 horas (CDMX,
            marzo 2025). Para clínica veterinaria mexicana, escalar a 4×2:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-5 text-center">
                <div className="text-3xl font-bold text-violet-400">4</div>
                <div className="text-xs text-slate-400 mt-2">Cirugías/día (45–60 min c/u)</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-5 text-center">
                <div className="text-3xl font-bold text-violet-400">2</div>
                <div className="text-xs text-slate-400 mt-2">Días de cirugía/mes</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-5 text-center">
                <div className="text-3xl font-bold text-violet-400">8</div>
                <div className="text-xs text-slate-400 mt-2">Cirugías/mes</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-5 text-center">
                <div className="text-3xl font-bold text-violet-400">96</div>
                <div className="text-xs text-slate-400 mt-2">Cirugías/año</div>
              </CardContent>
            </Card>
          </div>

          {/* ROI Table */}
          <h3 className="text-xl md:text-2xl font-semibold text-white mt-16 mb-2">
            ROI detallado · 8 cirugías/mes a MXN 22,000
          </h3>
          <p className="text-sm text-slate-400 mb-8 max-w-3xl">
            Promedio sobre rango público mexicano (MXN 15K–26K/dos ojos) — verificar precios oficiales
            vía cotización COINDISSA
          </p>

          <Card className="bg-slate-800/50 border-slate-700/50 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-800/80 border-b border-slate-700">
                  <th className="px-4 md:px-6 py-4 text-left text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    Concepto
                  </th>
                  <th className="px-4 md:px-6 py-4 text-right text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    Mensual
                  </th>
                  <th className="px-4 md:px-6 py-4 text-right text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    Anual
                  </th>
                </tr>
              </thead>
              <tbody>
                {roiTable.map((row, idx) => (
                  <tr
                    key={idx}
                    className={`border-b border-slate-700/50 ${
                      row.highlight ? "bg-violet-400/5" : ""
                    }`}
                  >
                    <td
                      className={`px-4 md:px-6 py-4 text-sm ${
                        row.highlight ? "font-semibold text-white" : "text-slate-300"
                      }`}
                    >
                      {row.concept}
                    </td>
                    <td
                      className={`px-4 md:px-6 py-4 text-sm text-right font-mono ${
                        row.highlight ? "text-violet-400 font-bold" : "text-slate-200"
                      }`}
                    >
                      {row.monthly}
                    </td>
                    <td
                      className={`px-4 md:px-6 py-4 text-sm text-right font-mono ${
                        row.highlight ? "text-violet-400 font-bold" : "text-slate-200"
                      }`}
                    >
                      {row.annual}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card className="mt-6 bg-gradient-to-br from-violet-400/10 to-violet-600/5 border-violet-400/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <TrendingUp className="h-5 w-5 text-violet-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-base font-semibold text-white mb-2">
                    A 48 meses · margen acumulado ≈ MXN 4.3M
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Equipo de propiedad opcional al final del contrato (valor residual típico
                    5–10%), upgrade vía nuevo arrendamiento. Estimación industria USD 35K–80K para
                    M220 F12 nuevo; refurbished disponible hasta 50% menos<SourceRef number={15} />.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* V5 Implications */}
          <Card className="mt-12 bg-slate-800/50 border-slate-700/50 border-l-4 border-l-violet-400">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Target className="h-5 w-5 text-violet-400" />
                <h3 className="text-lg font-semibold text-white">
                  Implicaciones para COINDISSA — Vertical 5
                </h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-violet-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">
                      Construir un calculador interactivo
                    </span>{" "}
                    en sitio web (&quot;Calculadora COINDISSA: tu microscopio en 48 meses&quot;),
                    parametrizable por # cirugías y precio.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-violet-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">
                      Alianza formal con LeaseMD o LeaseForU
                    </span>{" "}
                    — COINDISSA pre-aprueba financiamiento, cliente recibe cotización en &lt;30 min.
                    Reduce fricción de venta de meses a semanas.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-violet-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">
                      Storytelling con caso piloto
                    </span>{" "}
                    (Hospital Delta, Animal Home u Oftalvet) que documente sus números del primer
                    año.
                  </div>
                </li>
                <li className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-violet-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">
                      Programa &quot;certificación de cirujano premium&quot;
                    </span>{" "}
                    — si compras/arrendas Leica, COINDISSA paga participación a AMMVEE, SOMOVE o
                    CLOVE. Refuerza la decisión y reduce riesgo de equipo subutilizado.
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* PLAN POR FASES */}
      <section id="plan" className="py-20 md:py-28 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
              Recomendaciones
            </span>
            <Separator className="bg-slate-700/50 flex-1 max-w-[100px]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            Tres fases. Treinta y seis meses. Ocho jugadas concretas.
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed mt-6 max-w-3xl">
            Plataforma y marca primero. Luego anclas institucionales. Después categoría de impacto.
          </p>

          <div className="mt-16 space-y-12">
            {phasePlan.map((phase, idx) => {
              const accent = verticalAccent[phase.color]
              return (
                <div key={idx} className="relative">
                  {/* Phase header */}
                  <div className="flex items-center gap-4 mb-8">
                    <div
                      className={`flex items-center justify-center h-14 w-14 rounded-xl ${accent.bg} ring-1 ${accent.ring}`}
                    >
                      <span className={`text-xl font-bold ${accent.text}`}>{idx + 1}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-baseline gap-3">
                        <h3 className="text-2xl font-bold text-white">{phase.phase}</h3>
                        <Badge
                          className={`${accent.bg} ${accent.text} hover:opacity-90 border-0`}
                        >
                          <Calendar className="h-3 w-3 mr-1.5" />
                          {phase.period}
                        </Badge>
                      </div>
                      <div className="text-sm text-slate-400 mt-1">{phase.title}</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 ml-0 md:ml-18">
                    {phase.actions.map((action, aidx) => (
                      <Card
                        key={aidx}
                        className={`bg-slate-800/50 border-slate-700/50 border-l-4 ${accent.border}`}
                      >
                        <CardContent className="p-5 h-full flex flex-col">
                          <div className="flex items-start gap-2 mb-3">
                            <span
                              className={`flex items-center justify-center text-xs font-bold w-6 h-6 rounded-full ${accent.bg} ${accent.text} shrink-0`}
                            >
                              {idx === 0 ? aidx + 1 : idx === 1 ? aidx + 4 : aidx + 7}
                            </span>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                              {action.title}
                            </h4>
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed mb-4 flex-1">
                            {action.description}
                          </p>
                          <div className="space-y-2 pt-3 border-t border-slate-700/50">
                            <div>
                              <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-0.5">
                                Inversión
                              </div>
                              <div className={`text-xs font-mono ${accent.text}`}>
                                {action.budget}
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-0.5">
                                Benchmark
                              </div>
                              <div className="text-xs text-slate-200 leading-snug">
                                {action.benchmark}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Thresholds */}
          <div className="mt-20">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
                Umbrales que cambian la estrategia
              </span>
              <Separator className="bg-slate-700/50 flex-1 max-w-[100px]" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-8">
              Las condiciones bajo las cuales el plan se reescribe.
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {thresholds.map((t, idx) => {
                const typeStyles = {
                  growth: { color: "emerald", icon: TrendingUp, label: "Crecimiento" },
                  defensive: { color: "amber", icon: ShieldAlert, label: "Defensa" },
                  opportunity: { color: "violet", icon: Lightbulb, label: "Oportunidad" },
                }
                const style = typeStyles[t.type as keyof typeof typeStyles]
                const Icon = style.icon
                const colors = verticalAccent[style.color]
                return (
                  <Card key={idx} className="bg-slate-800/50 border-slate-700/50">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`p-1.5 rounded ${colors.bg}`}>
                          <Icon className={`h-3.5 w-3.5 ${colors.text}`} />
                        </div>
                        <Badge className={`${colors.bg} ${colors.text} hover:opacity-90 text-[10px] uppercase tracking-wider border-0`}>
                          {style.label}
                        </Badge>
                      </div>
                      <div className="text-xs uppercase tracking-wider text-slate-500 mb-1">
                        Si...
                      </div>
                      <div className="text-sm text-white font-semibold mb-3">{t.trigger}</div>
                      <div className="text-xs uppercase tracking-wider text-slate-500 mb-1">
                        Entonces...
                      </div>
                      <div className={`text-sm ${colors.text}`}>{t.response}</div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CAVEATS */}
      <section id="caveats" className="py-20 md:py-28 bg-slate-950">
        <div className="max-w-4xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
              Caveats
            </span>
            <Separator className="bg-slate-700/50 flex-1 max-w-[100px]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            Lo que esta investigación <span className="italic">no</span> resuelve por sí sola.
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed mt-6 max-w-3xl">
            Nueve puntos a tomar en cuenta antes de comprometer presupuesto o presentar al cliente.
          </p>

          <Accordion type="multiple" className="mt-12 space-y-3">
            {caveats.map((c, idx) => (
              <AccordionItem
                key={idx}
                value={`item-${idx}`}
                className="bg-slate-800/50 border border-slate-700/50 rounded-lg px-5 data-[state=open]:border-amber-400/30"
              >
                <AccordionTrigger className="hover:no-underline py-4 text-left">
                  <div className="flex items-start gap-3 pr-3">
                    <span className="text-amber-400 font-bold text-sm shrink-0 mt-0.5">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm md:text-base text-white font-medium leading-snug">
                      {c.title}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pl-9 text-sm text-slate-300 leading-relaxed pb-4">
                  {c.body}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* FUENTES */}
      <section className="py-16 md:py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-6 md:px-8 lg:px-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-8">
            Fuentes y metodología
          </h2>

          <div className="space-y-4">
            {Object.entries(sources).map(([num, source]) => (
              <div key={num} className="flex items-start gap-4">
                <span className="text-amber-400 font-bold text-sm shrink-0 font-mono">
                  [{num}]
                </span>
                <div>
                  <span className="font-semibold text-white">{source.name}</span>
                  <span className="text-slate-400"> — {source.detail}</span>
                </div>
              </div>
            ))}
          </div>

          <Card className="mt-8 bg-slate-800/50 border-slate-700/50">
            <CardContent className="p-5">
              <p className="text-sm text-slate-400 leading-relaxed">
                <span className="font-semibold text-slate-300">Nota metodológica:</span> Los datos
                clínicos provienen de literatura peer-reviewed (Vet Ophthalmol, J Vet Med Educ, BMC
                Med Educ, MedEdPORTAL). Los datos de mercado se complementan con sitios oficiales de
                gremiales (SOMOVE, AMMVEE, AZCARM, CLOVE), reportes de prensa nacional y bases
                gubernamentales (NAFIN, IMSS). Los precios de equipo Leica y tasas de
                arrendamiento son estimaciones de industria — confirmar con cotización oficial
                COINDISSA y cotizadores LeaseMD/LeaseForU antes de cualquier presentación a cliente.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-800 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-semibold text-slate-400">COINDISSA × Leica Microsystems</p>
          <p className="text-sm text-slate-500 mt-2">
            Distribuidor autorizado · Investigación de mercado veterinario premium MX · Fase 2 · 2026
          </p>
          <Separator className="bg-slate-800 my-6 max-w-xs mx-auto" />
          <p className="text-xs text-slate-600">Documento confidencial — uso interno</p>
          <div className="mt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-amber-400 transition-colors"
            >
              <ArrowLeft className="h-3 w-3" />
              Volver a Fase 1
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
