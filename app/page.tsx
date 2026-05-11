"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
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
  TrendingUp,
  MapPin,
  Heart,
  Menu,
  ArrowRight,
  Target,
  Eye,
  Microscope,
  CheckCircle,
  XCircle,
  DollarSign,
  Clock,
  Users,
  Star,
  MessageSquare,
  Calendar,
  Award,
  Zap,
  ShieldCheck,
  Brain,
  Stethoscope,
  Globe,
} from "lucide-react"

// =====================
// SOURCES DATA
// =====================

const sources: Record<number, { name: string; detail: string }> = {
  1: { name: "Mordor Intelligence", detail: "Estimación de mercado USD 1,170M, CAGR 6.39%" },
  2: { name: "Expert Market Research", detail: "Estimación de mercado USD 2,100M" },
  3: { name: "Grand View Research", detail: "CAGR 8.37% (2025-2030)" },
  4: { name: "Sedeco (Secretaría de Desarrollo Económico CDMX)", detail: "5,258 negocios de mascotas en CDMX" },
  5: { name: "AMAI", detail: "Diferencial de gasto NSE alto vs bajo (74% más)" },
  6: { name: "AMIS (Asociación Mexicana de Instituciones de Seguros)", detail: "72% millennials prefieren mascotas a hijos" },
  7: { name: "Deloitte", detail: "12-20% del gasto fijo de familias en mascotas" },
  8: { name: "UC Davis Veterinary Medicine", detail: "Reducción del 20% en costos por procedimiento con microscopio Leica" },
  9: { name: "ExpoMed Hub", detail: "Equipos modernos incrementan hasta 50% el volumen de pacientes" },
  10: { name: "AMHVET", detail: "Certificaciones de hospitales veterinarios" },
  11: { name: "Bye Bye Friend", detail: "10,000 contratos funerarios en 2025, crecimiento 48%" },
}

// =====================
// SOURCE REF COMPONENT
// =====================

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
// DATA FROM RESEARCH
// =====================

const kpis = [
  { value: "USD 1.2-1.7B", label: "Mercado veterinario MX" },
  { value: "8.4%", label: "Crecimiento anual (CAGR)" },
  { value: "18", label: "Hospitales prospecto en CDMX" },
  { value: "0", label: "Competidores en el segmento" },
]

const tier1Prospects = [
  {
    name: "OFTALVET",
    location: "CDMX",
    description: "Hospital líder nacional en oftalmología veterinaria con más de 30 años de trayectoria. Ya utiliza microscopios quirúrgicos para microcirugía ocular, facoemulsificación y cirugía intraocular. Cuenta con ~8-10 especialistas. Forma residentes que llevarán la preferencia de equipo a otros centros.",
    hasMicroscope: true,
    highlight: "Candidato ideal para upgrade o segunda unidad Leica",
  },
  {
    name: "EYECARE — Hospital de Oftalmología Veterinaria",
    location: "CDMX",
    description: "Declara explícitamente en su sitio web tener microscopios quirúrgicos y equipo de facoemulsificación. Urgencias 24h. Especialista principal: MVZ Paloma Ricarte. Asociado a la red WestCare.",
    hasMicroscope: true,
    highlight: "Candidato directo para upgrade, mantenimiento o segunda unidad",
  },
  {
    name: "Hospital Veterinario de Alta Especialidad DELTA",
    location: "Av. Cuauhtémoc 754, Narvarte Poniente",
    description: "Hospital grande con múltiples especialidades: oftalmología (cirugía de cataratas con reemplazo de lente intraocular), neurología, ortopedia, oncología, cirugía laparoscópica. Certificado AMHVET.",
    hasMicroscope: false,
    highlight: "La cirugía de cataratas con IOL requiere microscopio quirúrgico",
  },
  {
    name: "Hospital Veterinario de Especialidades UNAM (FMVZ)",
    location: "Circuito Exterior, Ciudad Universitaria, Coyoacán",
    description: "Principal centro formador de especialistas del país. Programas de residencia en neurología, ortopedia, oftalmología. Los residentes entrenados con equipo Leica lo replicarán en prácticas privadas.",
    hasMicroscope: false,
    highlight: "Altísimo impacto como vitrina de marca — compra mediante licitaciones",
  },
  {
    name: "NEUROVET México",
    location: "Ángel Urraza 204, Vértiz Narvarte",
    description: "Hospital especializado en neurología y neurocirugía veterinaria. Cuenta con resonancia magnética y tomografía propias. Director con posgrado en neurofisiología clínica y estancia en Milán.",
    hasMicroscope: false,
    highlight: "Realiza cirugía de columna y cerebro compleja donde los microscopios son esenciales",
  },
  {
    name: "Hospital IMAGEN",
    location: "CDMX",
    description: "Primera unidad de RM de uso exclusivo veterinario en México (Esaote). Especializado en neurología, neurocirugía y neuroimagen. Certificado AMHVET 3 años consecutivos.",
    hasMicroscope: false,
    highlight: "Pionero nacional en diagnóstico neurológico avanzado",
  },
  {
    name: "Centro Veterinario México",
    location: "Cincinnati 26, Cd. de los Deportes; Prol. Bosques de Reforma 1287",
    description: "Multi-sucursal. Declara explícitamente ofrecer microcirugía oftalmológica, neurología, neurocirugía y cirugía de especialidad. +20 años de experiencia.",
    hasMicroscope: false,
    highlight: "Múltiples sucursales = potencial de múltiples unidades",
  },
]

const tier2Prospects = [
  {
    name: "ANIMALITOS México",
    location: "Polanco, Lomas de Chapultepec, Interlomas, Coyoacán, Zona Esmeralda",
    description: "Cadena con 6+ sucursales en zonas premium. Cuentan con tomógrafo y resonancia magnética propios. Clientela de alto poder adquisitivo.",
    hasMicroscope: false,
    highlight: "Potencial de compra de múltiples unidades",
  },
  {
    name: "Hospital Veterinario ANIMAL HOME",
    location: "Coyoacán",
    description: "La Dra. Aytzeé Piñón tiene Maestría y Doctorado en Oftalmología Veterinaria. Cirugía de cataratas con tecnología suiza. Mayor número de MVZ certificados por AMHVET. +20 años de trayectoria.",
    hasMicroscope: false,
    highlight: "Especialista con doctorado en oftalmología veterinaria — KOL a cultivar",
  },
  {
    name: "Hospital Veterinario de Especialidades BRUSELAS",
    location: "Bruselas 79, Coyoacán",
    description: "Tiene el único quirófano con flujo laminar en veterinaria en México (especificaciones para prótesis y trasplantes). Cirugía artroscópica y laparoscópica. Primer equipo de imagen computarizado veterinario del país (350 MHz). ~19 médicos especialistas.",
    hasMicroscope: false,
    highlight: "Único quirófano con flujo laminar en veterinaria en México",
  },
  {
    name: "INREVET — Instituto de Neurología y Rehabilitación Veterinaria",
    location: "Nueces 184-C, Nueva Santa María, Azcapotzalco",
    description: "Único instituto en México dedicado exclusivamente a neurología/neurocirugía veterinaria. RM propia. Director con 35+ años de experiencia.",
    hasMicroscope: false,
    highlight: "Único instituto exclusivamente de neurología en México",
  },
]

const tier3Prospects = [
  {
    name: "VETALIA",
    location: "Condesa, Polanco, Del Valle, Interlomas, Satélite",
    description: "Cadena premium con múltiples sucursales. Revenue +400% en 2024. Planea 20 clínicas a finales 2025. Ofrece oftalmología y ortopedia.",
    hasMicroscope: false,
    highlight: "Potencial de equipamiento de múltiples sedes",
  },
  {
    name: "Hospital Veterinario UVM",
    location: "Calzada de Tlalpan 3058, Coyoacán",
    description: "Hospital universitario con 3 quirófanos de vanguardia y presupuesto institucional (UVM/Laureate). Forma nuevas generaciones. 20% descuento a comunidad = alto volumen quirúrgico.",
    hasMicroscope: false,
    highlight: "Presupuesto institucional y alto volumen quirúrgico",
  },
  {
    name: "ZOOTECA Veterinarios",
    location: "Polanco, Santa Fe, Interlomas, Tecamachalco",
    description: "Sucursales en zonas premium. Área de oftalmología dedicada (cuenta de Instagram separada: @zooteca.oftalmologia). 30+ años de experiencia.",
    hasMicroscope: false,
    highlight: "Área de oftalmología dedicada",
  },
  {
    name: "Torres Médicas WESTCARE",
    location: "Condesa y otras sedes",
    description: "Concepto innovador de 'torres médicas veterinarias'. Asociación con EyeCare para oftalmología. Modelo escalable.",
    hasMicroscope: false,
    highlight: "Modelo innovador y escalable",
  },
  {
    name: "VETME Hospital",
    location: "CDMX",
    description: "Se posiciona como 'primer hospital con equipamiento médico de alta especialidad'. Oftalmología veterinaria. Atención 24/365.",
    hasMicroscope: false,
    highlight: "Posicionamiento premium",
  },
  {
    name: "NEUROPETS",
    location: "CDMX",
    description: "Hospital especializado en neurología, ortopedia, oncología. Equipo de diagnóstico moderno.",
    hasMicroscope: false,
    highlight: "Especialización en neurología",
  },
  {
    name: "Hospital BANFIELD-UNAM",
    location: "CDMX",
    description: "Alianza UNAM + Mars, Inc. Respaldo corporativo enorme. Más enfocado en medicina preventiva que en alta especialidad quirúrgica.",
    hasMicroscope: false,
    highlight: "Adopción Leica podría replicarse en toda la red",
  },
]

const geoDistribution = [
  { zona: "Polanco", prospectos: "Animalitos, Vetalia, Zooteca", poder: "Muy alto" },
  { zona: "Lomas de Chapultepec", prospectos: "Animalitos (Prado Norte)", poder: "Muy alto" },
  { zona: "Interlomas", prospectos: "Animalitos, Vetalia, Zooteca", poder: "Muy alto" },
  { zona: "Santa Fe", prospectos: "Zooteca", poder: "Muy alto" },
  { zona: "Condesa/Hipódromo", prospectos: "Vetalia, WestCare", poder: "Alto" },
  { zona: "Del Valle/Narvarte", prospectos: "Vetalia, Delta, Neurovet", poder: "Alto" },
  { zona: "Coyoacán", prospectos: "HVE-UNAM, Bruselas, Animal Home, UVM", poder: "Medio-alto" },
]

const leicaProducts = [
  {
    model: "M220 F12",
    application: "Oftalmología entry-level",
    price: "$25,000-50,000 USD",
    priceMXN: "~MXN 500,000-1,000,000",
    fit: "Modelo estrella: Leica lo describe explícitamente 'para cirugía humana o veterinaria'. Compacto, portátil, LED dual. Se paga con 2-3 meses de cirugías de cataratas.",
    isStar: true,
  },
  {
    model: "Proveo 8",
    application: "Oftalmología premium",
    price: "$80,000-150,000 USD",
    priceMXN: "~MXN 1,500,000-3,000,000",
    fit: "OCT intraoperatorio EnFocus, CoAx 4 LED, zoom 6:1. Para hospitales de referencia que quieren ofrecer cirugía retiniana.",
    isStar: false,
  },
  {
    model: "M530 OHX",
    application: "Neurocirugía/columna",
    price: "$100,000-200,000 USD",
    priceMXN: "~MXN 2,000,000-4,000,000",
    fit: "FusionOptics, TriFluoro, GLOW800 AR. 36% más alcance que competidores. Para centros neurológicos avanzados.",
    isStar: false,
  },
  {
    model: "ARveo 8",
    application: "Neurocirugía avanzada",
    price: "$150,000-300,000+ USD",
    priceMXN: "~MXN 3,000,000-6,000,000+",
    fit: "Realidad aumentada, cobótica, 4K 3D. Para hospitales académicos y centros de investigación.",
    isStar: false,
  },
  {
    model: "M320",
    application: "ENT/Dental",
    price: "$30,000-60,000 USD",
    priceMXN: "~MXN 600,000-1,200,000",
    fit: "Compacto, 4K integrado, AgProtect antimicrobiano. Ideal para procedimientos de oído y dental avanzado.",
    isStar: false,
  },
]

const comparisonTable = [
  { criterio: "Modelo veterinario explícito", leica: "SÍ (M220 F12)", zeiss: "No", otros: "No" },
  { criterio: "Servicio técnico CDMX", leica: "Sí (ingenieros certificados)", zeiss: "Sí (directo)", otros: "No/limitado" },
  { criterio: "OCT intraoperatorio", leica: "EnFocus (Proveo 8)", zeiss: "Rescan 700", otros: "No" },
  { criterio: "Fluorescencia avanzada", leica: "TriFluoro + GLOW800 AR", zeiss: "FLOW 800, BLUE/YELLOW", otros: "No" },
  { criterio: "Presencia en veterinaria MX", leica: "Ninguna actualmente", zeiss: "Ninguna", otros: "Ninguna" },
  { criterio: "Precio relativo", leica: "Medio-alto", zeiss: "Alto (+10-20%)", otros: "Variable" },
]

const buyVsRent = [
  { factor: "Desembolso inicial", compra: "MXN 800,000 + IVA", arrendamiento: "MXN 0-80,000 (enganche)" },
  { factor: "Pago mensual", compra: "N/A", arrendamiento: "~MXN 22,000-28,000" },
  { factor: "Deducción ISR año 1", compra: "~MXN 80,000-200,000 (depreciación)", arrendamiento: "~MXN 264,000-336,000 (100% deducible)" },
  { factor: "Impacto en flujo de caja", compra: "Golpe severo inmediato", arrendamiento: "Distribuido, predecible" },
  { factor: "Riesgo de obsolescencia", compra: "Alto (activo propio)", arrendamiento: "Bajo (renovar al término)" },
]

const roiData = [
  { label: "Inversión M220 F12", value: "MXN 500K-1M" },
  { label: "Ingreso/cirugía cataratas", value: "MXN 25-50K/ojo" },
  { label: "Cirugías estimadas/mes", value: "3-6 ojos" },
  { label: "Ingreso mensual incremental", value: "MXN 75-300K" },
  { label: "Ingreso anual incremental", value: "MXN 0.9-3.6M" },
]

const objections = [
  {
    objection: '"Es demasiado caro"',
    response: "Con solo 2-3 cirugías de cataratas al mes, el equipo se paga solo en menos de 6 meses. Con arrendamiento puro, la renta es 100% deducible y no necesita desembolso. No es un gasto — es una inversión que genera ingresos desde el mes 1.",
  },
  {
    objection: '"No tenemos suficiente volumen"',
    response: "UC Davis reportó que su nuevo microscopio abrió más citas y procedimientos que antes no podían realizar. Las clínicas que incorporan microscopio dejan de referir pacientes y atraen nuevos. El volumen sigue al microscopio.",
  },
  {
    objection: '"Ya tenemos lupas quirúrgicas"',
    response: "Las lupas son excelentes para procedimientos extraoculares. Pero para cirugía intraocular — cataratas, glaucoma, transplante corneal — la literatura veterinaria es clara: el microscopio es indispensable. Además incluye grabación HD para marketing de su clínica.",
  },
  {
    objection: '"Prefiero equipo usado o de otra marca"',
    response: "Un microscopio usado carece de garantía del fabricante y la calibración óptica puede estar comprometida. COINDISSA le ofrece equipo nuevo con garantía completa, instalación certificada y soporte técnico local en CDMX con ingenieros certificados Leica.",
  },
  {
    objection: '"Necesito consultarlo con mi socio/contador"',
    response: "Por supuesto. ¿Le parece si preparo un análisis financiero detallado con ROI y ventajas fiscales del arrendamiento para que su contador lo revise? También puedo agendar una llamada breve con su socio para resolver dudas técnicas.",
  },
  {
    objection: '"No es el momento"',
    response: "Cada mes sin el microscopio significa pacientes e ingresos referidos a otras clínicas. Con arrendamiento, puede empezar a generar retorno inmediato sin descapitalizarse.",
  },
  {
    objection: '"¿Y si tiene problemas técnicos?"',
    response: "COINDISSA tiene ingenieros certificados por Leica aquí en CDMX. El tiempo de respuesta es local. Además, ofrecemos contratos de mantenimiento preventivo y el equipo incluye garantía del fabricante.",
  },
]

const processKPIs = [
  { fase: "Prospección", metrica: "Contactos nuevos", meta: "15-20" },
  { fase: "Calificación", metrica: "Tasa de calificación", meta: ">30%" },
  { fase: "Demo", metrica: "Demos realizadas", meta: "4-6" },
  { fase: "Propuesta", metrica: "Propuestas enviadas", meta: "3-4" },
  { fase: "Cierre", metrica: "Tasa de conversión", meta: ">25%" },
  { fase: "Posventa", metrica: "NPS / Satisfacción", meta: ">9/10" },
  { fase: "Referidos", metrica: "Referidos activos/trimestre", meta: "2-3" },
]

const saleCycles = [
  { model: "M220 F12", range: "~MXN 500K-1M", weeks: "4-8 semanas", width: 30 },
  { model: "Proveo/M844", range: "~MXN 1-2M", weeks: "8-16 semanas", width: 55 },
  { model: "M530/ARveo", range: "~MXN 2-5M+", weeks: "3-6 meses", width: 100 },
]

// =====================
// NAVIGATION
// =====================

const navLinks = [
  { href: "#oportunidad", label: "La oportunidad" },
  { href: "#prospectos", label: "Prospectos" },
  { href: "#portafolio", label: "Portafolio" },
  { href: "#plan", label: "Plan comercial" },
  { href: "#comprador", label: "Comprador" },
  { href: "#accion", label: "Acción" },
]

export default function CoindissaLeicaReport() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* STICKY NAVIGATION */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-lg border-b border-slate-800">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-end">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="h-5 w-px bg-slate-700 mx-1" />
            <Link
              href="/fase-2"
              className="flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors"
            >
              Fase 2 <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Navigation */}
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
                  <div className="h-px bg-slate-800 my-2" />
                  <Link
                    href="/fase-2"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 text-lg font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    Fase 2 <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>

      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex items-center justify-center relative bg-slate-950 pt-20">
        {/* Grid dots pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgba(51,65,85,0.2)_1px,_transparent_0)] bg-[length:32px_32px]" />
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white max-w-5xl mx-auto leading-tight text-balance">
            Ningún distribuidor en México vende microscopios quirúrgicos al sector veterinario.
            <span className="block text-amber-400 mt-2">Ninguno.</span>
          </h1>
          
          <p className="text-base md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mt-8">
            18 hospitales veterinarios en CDMX ya operan cirugías que requieren exactamente el equipo que COINDISSA distribuye. Un mercado de USD 1.2 mil millones<SourceRef number={1} /> crece 8% anual<SourceRef number={3} />. Y la competencia no existe. Este es el plan para tomarlo.
          </p>

          {/* KPI Strip */}
          <div className="grid grid-cols-2 gap-4 mt-12 max-w-4xl mx-auto">
            {kpis.map((kpi, idx) => (
              <Card key={idx} className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-4 md:p-6">
                  <div className="text-2xl md:text-4xl font-bold text-amber-400">{kpi.value}</div>
                  <div className="text-xs uppercase tracking-wider text-slate-400 mt-2">{kpi.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12">
            <Button
              asChild
              className="w-full md:w-auto bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-semibold text-lg px-8 py-6 rounded-lg hover:from-amber-400 hover:to-amber-500 shadow-lg shadow-amber-500/20 h-auto"
            >
              <a href="#plan">
                Ver el plan comercial completo <ArrowRight className="ml-2 h-5 w-5 inline" />
              </a>
            </Button>
          </div>

          <p className="text-sm text-slate-500 mt-6">
            Investigación de mercado · COINDISSA · Marzo 2026
          </p>
        </div>
      </section>

      {/* SECTION 2: LA OPORTUNIDAD */}
      <section id="oportunidad" className="py-20 md:py-28 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            Las familias mexicanas gastan más en sus mascotas que en su propia salud. Ese dato lo cambia todo.
          </h2>
          
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed mt-6 max-w-4xl">
            <span className="font-semibold text-white">MXN 3,500 al mes por mascota</span> vs. MXN 791 en salud propia. El <span className="font-semibold text-white">72% de millennials</span><SourceRef number={6} /> prefiere mascotas a hijos. El mercado veterinario mexicano alcanza <span className="font-semibold text-amber-400">USD 1.2-1.7 mil millones</span><SourceRef number={1} /><SourceRef number={2} /> y crece al 8.4% anual<SourceRef number={3} /> — el doble que la economía general.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {/* Card 1 - El mercado */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-400/10">
                    <TrendingUp className="h-5 w-5 text-amber-400" />
                  </div>
                  <CardTitle className="text-lg text-white">El mercado</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-2xl font-bold text-amber-400">USD 1.2-1.7B<SourceRef number={1} /><SourceRef number={2} /></div>
                  <div className="text-sm text-slate-300">Mercado veterinario México 2024-2025</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-400">8.37%<SourceRef number={3} /></div>
                  <div className="text-sm text-slate-300">CAGR 2025-2030 (Grand View Research)</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-400">5-7.25%</div>
                  <div className="text-sm text-slate-300">CAGR segmento diagnósticos — el más acelerado</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-400">#1 LATAM</div>
                  <div className="text-sm text-slate-300">México lidera junto con Brasil (USD 4.37B regional)</div>
                </div>
              </CardContent>
            </Card>

            {/* Card 2 - CDMX: el epicentro */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-sky-400/10">
                    <MapPin className="h-5 w-5 text-sky-400" />
                  </div>
                  <CardTitle className="text-lg text-white">CDMX: el epicentro</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-2xl font-bold text-amber-400">5,258<SourceRef number={4} /></div>
                  <div className="text-sm text-slate-300">Negocios de mascotas en CDMX (Sedeco)</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-400">+27%</div>
                  <div className="text-sm text-slate-300">Crecimiento en establecimientos en 3 años</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-400">150-250</div>
                  <div className="text-sm text-slate-300">Clínicas/hospitales premium estimados</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-400">USD 36-106M</div>
                  <div className="text-sm text-slate-300">Segmento premium capitalino</div>
                </div>
              </CardContent>
            </Card>

            {/* Card 3 - La demanda es irreversible */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-rose-400/10">
                    <Heart className="h-5 w-5 text-rose-400" />
                  </div>
                  <CardTitle className="text-lg text-white">Demanda irreversible</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-2xl font-bold text-amber-400">80M+</div>
                  <div className="text-sm text-slate-300">Mascotas en México (43.8M perros, 16.2M gatos)</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-400">69.8%</div>
                  <div className="text-sm text-slate-300">Hogares mexicanos con al menos una mascota</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-400">+74%<SourceRef number={5} /></div>
                  <div className="text-sm text-slate-300">Mayor gasto en mascotas NSE alto vs bajo (AMAI)</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-400">MXN 34,000</div>
                  <div className="text-sm text-slate-300">Gasto anual promedio por mascota</div>
                </div>
                <Separator className="bg-slate-700/50" />
                <div className="text-sm text-slate-300 space-y-2">
                  <p><span className="text-amber-400 font-semibold">Seguros para mascotas:</span> creció de 2.2% (2020) a 6% (2023), con 95.7% sin asegurar — acelerador futuro enorme para procedimientos costosos</p>
                  <p><span className="text-amber-400 font-semibold">Servicios funerarios:</span> Bye Bye Friend vendió 10,000 contratos en 2025, crecimiento 48%<SourceRef number={11} /></p>
                  <p><span className="text-amber-400 font-semibold">Dato cultural:</span> Mascotas ya se incluyen en convenios de divorcio en CDMX</p>
                  <p><span className="text-amber-400 font-semibold">12-20%</span><SourceRef number={7} /> del gasto fijo familiar va a mascotas (Deloitte)</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <p className="text-lg text-slate-300 italic text-center mt-12 max-w-3xl mx-auto">
            COINDISSA tiene la infraestructura, la marca y los ingenieros. Lo único que falta es apuntar.
          </p>
        </div>
      </section>

      {/* SECTION 3: VACÍO COMPETITIVO */}
      <section className="py-20 md:py-28 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            Zeiss no lo vende. Olympus no lo vende. Ningún distribuidor local lo ofrece. El segmento está vacío.
          </h2>
          
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed mt-6 max-w-4xl">
            La investigación confirmó que <span className="font-semibold text-white">ningún distribuidor de equipo médico de alta gama en México</span> está vendiéndole al mercado veterinario. Ni siquiera Zeiss, que es el #1 mundial y tiene presencia directa en el país.
          </p>

          {/* Comparison Table */}
          <div className="mt-12 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-800">
                  <th className="px-4 py-3 text-sm font-semibold text-slate-300">Criterio</th>
                  <th className="px-4 py-3 text-sm font-semibold text-slate-300">Leica (COINDISSA)</th>
                  <th className="px-4 py-3 text-sm font-semibold text-slate-300">Zeiss</th>
                  <th className="px-4 py-3 text-sm font-semibold text-slate-300">Otros</th>
                </tr>
              </thead>
              <tbody>
                {comparisonTable.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-slate-900/50" : "bg-slate-800/30"}>
                    <td className="px-4 py-3 text-sm text-slate-300">{row.criterio}</td>
                    <td className="px-4 py-3 text-sm">
                      {row.leica.includes("SÍ") ? (
                        <Badge className="bg-emerald-400/10 text-emerald-400 hover:bg-emerald-400/20">{row.leica}</Badge>
                      ) : (
                        <span className="text-slate-300">{row.leica}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {row.zeiss === "No" || row.zeiss === "Ninguna" ? (
                        <Badge className="bg-red-400/10 text-red-400 hover:bg-red-400/20">{row.zeiss}</Badge>
                      ) : (
                        <span className="text-slate-300">{row.zeiss}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {row.otros === "No" || row.otros === "Ninguna" || row.otros === "No/limitado" ? (
                        <Badge className="bg-red-400/10 text-red-400 hover:bg-red-400/20">{row.otros}</Badge>
                      ) : (
                        <span className="text-slate-300">{row.otros}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Highlight box */}
          <Card className="mt-8 bg-slate-800/50 border-l-4 border-l-amber-400 border-slate-700/50">
            <CardContent className="p-6">
              <p className="text-slate-200 leading-relaxed">
                <span className="font-semibold text-white">Leica es el único fabricante premium con un modelo diseñado explícitamente para veterinaria</span> (M220 F12). COINDISSA tiene <span className="font-semibold text-white">ingenieros certificados Leica en CDMX</span>. Quien llegue primero define el estándar.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* SECTION 3.5: PROCEDIMIENTOS QUE JUSTIFICAN EL MICROSCOPIO */}
      <section className="py-20 md:py-28 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            La cirugía de cataratas cobra MXN 15,000-50,000 por ojo. El microscopio se paga en semanas, no en años.
          </h2>
          
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed mt-6 max-w-4xl">
            Estos son los procedimientos veterinarios que justifican la inversión en un microscopio quirúrgico Leica. Sin esta tecnología, los hospitales refieren pacientes — y pierden ingresos.
          </p>

          {/* Procedures Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {/* Card 1 - Oftalmología */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-400/10">
                      <Eye className="h-5 w-5 text-amber-400" />
                    </div>
                    <CardTitle className="text-lg text-white">Oftalmología</CardTitle>
                  </div>
                  <Badge className="bg-amber-400/10 text-amber-400">Mercado primario</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-xl font-bold text-amber-400">USD 485M → USD 697M</div>
                  <div className="text-sm text-slate-300">Mercado global 2024 → 2029 (CAGR 7.5%)</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-amber-400">MXN 15,000-50,000/ojo</div>
                  <div className="text-sm text-slate-300">Facoemulsificación con IOL en México</div>
                </div>
                <p className="text-sm text-slate-300">
                  Solo <span className="text-white font-semibold">{'"contados centros"'}</span> en México tienen el equipo necesario para cirugía intraocular. La literatura veterinaria describe el microscopio como {'"indispensable"'} para cataratas, glaucoma y transplante corneal.
                </p>
              </CardContent>
            </Card>

            {/* Card 2 - Neurocirugía */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-sky-400/10">
                      <Brain className="h-5 w-5 text-sky-400" />
                    </div>
                    <CardTitle className="text-lg text-white">Neurocirugía</CardTitle>
                  </div>
                  <Badge className="bg-sky-400/10 text-sky-400">Mayor crecimiento</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-xl font-bold text-amber-400">~USD 5,500</div>
                  <div className="text-sm text-slate-300">Paquete completo cirugía IVDD en CDMX</div>
                </div>
                <p className="text-sm text-slate-300">
                  IVDD (enfermedad del disco intervertebral) es <span className="text-white font-semibold">extremadamente común</span> en razas como Dachshund y French Bulldog. La resección de tumores cerebrales con técnicas microquirúrgicas y fluorescencia es un procedimiento emergente.
                </p>
                <p className="text-sm text-slate-400">
                  vs. USD 6,000-13,000 en EE.UU. — ahorro del 50%+
                </p>
              </CardContent>
            </Card>

            {/* Card 3 - Otros procedimientos */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-400/10">
                      <Stethoscope className="h-5 w-5 text-emerald-400" />
                    </div>
                    <CardTitle className="text-lg text-white">Otros procedimientos</CardTitle>
                  </div>
                  <Badge className="bg-emerald-400/10 text-emerald-400">Portafolio amplio</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span><span className="text-white font-semibold">Microcirugía vascular:</span> anastomosis, colgajos libres, reconstructiva</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span><span className="text-white font-semibold">Cirugía de oído:</span> TECA, miringotomía</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span><span className="text-white font-semibold">Dental/maxilofacial avanzado</span></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span><span className="text-white font-semibold">Oncología quirúrgica:</span> márgenes microscópicos</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Card 4 - Turismo médico */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-rose-400/10">
                      <Globe className="h-5 w-5 text-rose-400" />
                    </div>
                    <CardTitle className="text-lg text-white">Turismo médico veterinario</CardTitle>
                  </div>
                  <Badge className="bg-rose-400/10 text-rose-400">Oportunidad emergente</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-xl font-bold text-amber-400">70-80% ahorro</div>
                  <div className="text-sm text-slate-300">De EE.UU. a México en procedimientos veterinarios</div>
                </div>
                <p className="text-sm text-slate-300">
                  El turismo médico veterinario es una <span className="text-white font-semibold">tendencia creciente</span>. Las clínicas mexicanas con equipo de alta gama capturan pacientes internacionales que buscan calidad a menor costo.
                </p>
                <p className="text-sm text-slate-400">
                  Amplifica enormemente la oportunidad para clínicas con equipo premium.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* UC Davis Highlight Box */}
          <Card className="mt-8 bg-slate-800/50 border-l-4 border-l-amber-400 border-slate-700/50">
            <CardContent className="p-6">
              <p className="text-slate-200 leading-relaxed">
                <span className="font-semibold text-amber-400">{'"UC Davis actualizó su microscopio Leica con OCT intraoperatorio y reportó una reducción del 20% en costos por procedimiento<SourceRef number={8} /> y apertura de nuevos tipos de cirugías que antes no podían realizar."'}</span>
                <span className="block text-slate-400 text-sm mt-2">— UC Davis Veterinary Medicine</span>
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* SECTION 4: MAPA DE 18 PROSPECTOS */}
      <section id="prospectos" className="py-20 md:py-28 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            18 hospitales reales. Nombre, dirección, especialidad y nivel de urgencia de compra.
          </h2>
          
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed mt-6 max-w-4xl">
            No son prospectos teóricos. Son hospitales que hoy operan cirugías de cataratas, neurocirugía y microcirugía en CDMX — procedimientos que requieren exactamente el equipo que distribuimos.
          </p>

          {/* Tabs for Tiers */}
          <Tabs defaultValue="tier1" className="mt-12">
            <TabsList className="bg-slate-800/50 border border-slate-700/50 p-1">
              <TabsTrigger value="tier1" className="data-[state=active]:bg-amber-400/20 data-[state=active]:text-amber-400">
                Tier 1 — Máxima (7)
              </TabsTrigger>
              <TabsTrigger value="tier2" className="data-[state=active]:bg-sky-400/20 data-[state=active]:text-sky-400">
                Tier 2 — Alta (4)
              </TabsTrigger>
              <TabsTrigger value="tier3" className="data-[state=active]:bg-slate-400/20 data-[state=active]:text-slate-300">
                Tier 3 — Media (7)
              </TabsTrigger>
            </TabsList>

            <TabsContent value="tier1" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tier1Prospects.map((prospect, idx) => (
                  <Card key={idx} className="bg-slate-800/50 border-slate-700/50 hover:scale-[1.02] hover:border-amber-400/50 transition-all duration-300">
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <Badge className="bg-amber-400/10 text-amber-400">Tier 1</Badge>
                        {prospect.hasMicroscope && (
                          <Badge className="bg-emerald-400/10 text-emerald-400">Ya usa microscopio</Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg text-white mt-2">{prospect.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 text-sm text-slate-400 mb-3">
                        <MapPin className="h-4 w-4" />
                        {prospect.location}
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{prospect.description}</p>
                      <p className="text-sm text-amber-400 font-medium mt-3">{prospect.highlight}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="tier2" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tier2Prospects.map((prospect, idx) => (
                  <Card key={idx} className="bg-slate-800/50 border-slate-700/50 hover:scale-[1.02] hover:border-sky-400/50 transition-all duration-300">
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <Badge className="bg-sky-400/10 text-sky-400">Tier 2</Badge>
                        {prospect.hasMicroscope && (
                          <Badge className="bg-emerald-400/10 text-emerald-400">Ya usa microscopio</Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg text-white mt-2">{prospect.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 text-sm text-slate-400 mb-3">
                        <MapPin className="h-4 w-4" />
                        {prospect.location}
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{prospect.description}</p>
                      <p className="text-sm text-sky-400 font-medium mt-3">{prospect.highlight}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="tier3" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tier3Prospects.map((prospect, idx) => (
                  <Card key={idx} className="bg-slate-800/50 border-slate-700/50 hover:scale-[1.02] hover:border-slate-500/50 transition-all duration-300">
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <Badge className="bg-slate-400/10 text-slate-400">Tier 3</Badge>
                        {prospect.hasMicroscope && (
                          <Badge className="bg-emerald-400/10 text-emerald-400">Ya usa microscopio</Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg text-white mt-2">{prospect.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 text-sm text-slate-400 mb-3">
                        <MapPin className="h-4 w-4" />
                        {prospect.location}
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{prospect.description}</p>
                      <p className="text-sm text-slate-400 font-medium mt-3">{prospect.highlight}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Geographic Distribution Table */}
          <div className="mt-12">
            <h3 className="text-xl md:text-2xl font-semibold text-white mb-6">Distribución geográfica estratégica</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-800">
                    <th className="px-4 py-3 text-sm font-semibold text-slate-300">Zona</th>
                    <th className="px-4 py-3 text-sm font-semibold text-slate-300">Prospectos</th>
                    <th className="px-4 py-3 text-sm font-semibold text-slate-300">Poder adquisitivo</th>
                  </tr>
                </thead>
                <tbody>
                  {geoDistribution.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-slate-900/50" : "bg-slate-800/30"}>
                      <td className="px-4 py-3 text-sm text-white font-medium">{row.zona}</td>
                      <td className="px-4 py-3 text-sm text-slate-300">{row.prospectos}</td>
                      <td className="px-4 py-3 text-sm">
                        <Badge className={
                          row.poder === "Muy alto" 
                            ? "bg-amber-400/10 text-amber-400" 
                            : row.poder === "Alto" 
                            ? "bg-sky-400/10 text-sky-400" 
                            : "bg-slate-400/10 text-slate-400"
                        }>
                          {row.poder}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-lg text-slate-300 font-medium text-center mt-12 max-w-3xl mx-auto">
            <span className="text-amber-400">5 de estos 18 prospectos</span> ya realizan cirugías que requieren microscopio quirúrgico. Son compradores inmediatos.
          </p>
        </div>
      </section>

      {/* SECTION 5: PORTAFOLIO LEICA */}
      <section id="portafolio" className="py-20 md:py-28 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            Desde MXN 500K hasta MXN 5M+. Un microscopio para cada nivel de hospital.
          </h2>
          
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed mt-6 max-w-4xl">
            El <span className="font-semibold text-white">M220 F12</span> es la puerta de entrada: compacto, portátil, y Leica lo diseñó explícitamente para cirugía veterinaria. <span className="font-semibold text-amber-400">Se paga con 2-3 meses de cirugías de cataratas.</span>
          </p>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {leicaProducts.map((product, idx) => (
              <Card 
                key={idx} 
                className={`bg-slate-800/50 border-slate-700/50 hover:scale-[1.02] transition-all duration-300 ${
                  product.isStar ? "border-amber-400 ring-1 ring-amber-400/30" : ""
                }`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <Badge className="bg-sky-400/10 text-sky-400">{product.application}</Badge>
                    {product.isStar && (
                      <Badge className="bg-amber-400/10 text-amber-400">
                        <Star className="h-3 w-3 mr-1 inline" />
                        Modelo estrella
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl text-white mt-2">{product.model}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-amber-400 mb-2">{product.priceMXN}</div>
                  <div className="text-sm text-slate-500 mb-4">{product.price}</div>
                  <p className="text-sm text-slate-300 leading-relaxed">{product.fit}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* FusionOptics Highlight */}
          <Card className="mt-8 bg-slate-800/50 border-l-4 border-l-amber-400 border-slate-700/50">
            <CardContent className="p-6">
              <p className="text-slate-200 leading-relaxed">
                <span className="font-semibold text-amber-400">Tecnología FusionOptics (exclusiva Leica, patentada):</span> combina alta resolución con profundidad de campo — especialmente valiosa en veterinaria donde los ojos animales son significativamente más pequeños y las cavidades quirúrgicas varían enormemente entre especies.
              </p>
            </CardContent>
          </Card>

          {/* Buy vs Rent Tabs */}
          <div className="mt-16">
            <h3 className="text-xl md:text-2xl font-semibold text-white mb-6">Compra vs. Arrendamiento</h3>
            
            <Tabs defaultValue="comparison" className="mt-6">
              <TabsList className="bg-slate-800/50 border border-slate-700/50 p-1">
                <TabsTrigger value="comparison" className="data-[state=active]:bg-amber-400/20 data-[state=active]:text-amber-400">
                  Comparativa
                </TabsTrigger>
                <TabsTrigger value="rent" className="data-[state=active]:bg-sky-400/20 data-[state=active]:text-sky-400">
                  Arrendamiento puro
                </TabsTrigger>
              </TabsList>

              <TabsContent value="comparison" className="mt-6">
                <p className="text-slate-400 mb-4">Ejemplo: M220 F12 a MXN 800,000</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-800">
                        <th className="px-4 py-3 text-sm font-semibold text-slate-300">Factor</th>
                        <th className="px-4 py-3 text-sm font-semibold text-slate-300">Compra directa</th>
                        <th className="px-4 py-3 text-sm font-semibold text-slate-300">Arrendamiento puro 48 meses</th>
                      </tr>
                    </thead>
                    <tbody>
                      {buyVsRent.map((row, idx) => (
                        <tr key={idx} className={idx % 2 === 0 ? "bg-slate-900/50" : "bg-slate-800/30"}>
                          <td className="px-4 py-3 text-sm text-white font-medium">{row.factor}</td>
                          <td className="px-4 py-3 text-sm text-slate-300">{row.compra}</td>
                          <td className="px-4 py-3 text-sm text-slate-300">{row.arrendamiento}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="rent" className="mt-6">
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-white mb-4">Ventajas del arrendamiento puro</h4>
                        <ul className="space-y-3">
                          <li className="flex items-start gap-2 text-sm text-slate-300">
                            <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                            <span><span className="font-semibold text-white">100% deducible de ISR</span> — rentas completas</span>
                          </li>
                          <li className="flex items-start gap-2 text-sm text-slate-300">
                            <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                            <span><span className="font-semibold text-white">IVA acreditable</span> en cada pago mensual</span>
                          </li>
                          <li className="flex items-start gap-2 text-sm text-slate-300">
                            <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                            <span>No aparece como <span className="font-semibold text-white">pasivo</span> en el balance</span>
                          </li>
                          <li className="flex items-start gap-2 text-sm text-slate-300">
                            <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                            <span>Plazos de <span className="font-semibold text-white">12-60 meses</span></span>
                          </li>
                          <li className="flex items-start gap-2 text-sm text-slate-300">
                            <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                            <span>Enganche de <span className="font-semibold text-white">0-20%</span> según esquema</span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white mb-4">Empresas de leasing</h4>
                        <ul className="space-y-3">
                          <li className="flex items-center gap-2 text-sm text-slate-300">
                            <Badge className="bg-sky-400/10 text-sky-400">LeaseMD</Badge>
                            <span>3,000+ médicos atendidos</span>
                          </li>
                          <li className="flex items-center gap-2 text-sm text-slate-300">
                            <Badge className="bg-sky-400/10 text-sky-400">Lendi Smart Leasing</Badge>
                            <span>Plazos flexibles</span>
                          </li>
                          <li className="flex items-center gap-2 text-sm text-slate-300">
                            <Badge className="bg-sky-400/10 text-sky-400">Prolife Medica</Badge>
                            <span>Especializado en salud</span>
                          </li>
                        </ul>
                        <Separator className="bg-slate-700/50 my-4" />
                        <p className="text-sm text-slate-400">
                          El arrendamiento representa el <span className="text-amber-400 font-semibold">35-45%</span> de las transacciones de equipo médico en México.
                        </p>
                      </div>
                    </div>
                    <Card className="mt-6 bg-slate-900/50 border-l-4 border-l-amber-400 border-slate-700/50">
                      <CardContent className="p-4">
                        <p className="text-slate-200 text-sm">
                          <span className="font-semibold text-amber-400">Pitch visual:</span> {'"La renta mensual equivale a UNA cirugía de cataratas. Las demás son utilidad neta."'}
                        </p>
                      </CardContent>
                    </Card>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* ROI Box */}
          <Card className="mt-12 bg-gradient-to-r from-amber-400/5 to-transparent border-amber-400/30">
            <CardHeader>
              <CardTitle className="text-xl text-white flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-amber-400" />
                ROI cuantificable
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-6">
                {roiData.map((item, idx) => (
                  <div key={idx}>
                    <div className="text-xl md:text-2xl font-bold text-amber-400">{item.value}</div>
                    <div className="text-sm text-slate-400">{item.label}</div>
                  </div>
                ))}
              </div>
              <Separator className="bg-slate-700/50 my-6" />
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-amber-400">Payback: 2-12 meses</div>
                <p className="text-slate-400 mt-2">Estimación conservadora para M220 F12</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* SECTION 6: PLAN COMERCIAL */}
      <section id="plan" className="py-20 md:py-28 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            7 fases. Del primer WhatsApp al contrato firmado y la posventa que genera referidos.
          </h2>
          
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed mt-6 max-w-4xl">
            No es teoría comercial. Es un proceso probado con scripts de contacto, rutas de prospección en CDMX, estructura de demo de 90 minutos, y respuesta a las 7 objeciones más comunes.
          </p>

          {/* 7 Phases Accordion */}
          <Accordion type="single" collapsible className="mt-12 space-y-4">
            {/* FASE 1 */}
            <AccordionItem value="fase1" className="bg-slate-800/50 border-slate-700/50 rounded-lg px-4">
              <AccordionTrigger className="text-white hover:no-underline py-4">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-8 h-8 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold text-sm shrink-0">1</div>
                  <div>
                    <div className="font-semibold">Prospección y primer contacto</div>
                    <div className="text-sm text-slate-400 font-normal">WhatsApp, visitas directas y congresos clave</div>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-slate-300 pb-4">
                <div className="space-y-6 pl-12">
                  <div>
                    <h4 className="font-semibold text-white mb-2">Criterios de calificación rápida</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Facturación mayor a <span className="text-amber-400 font-semibold">MXN 500,000/mes</span></li>
                      <li>• Al menos un especialista quirúrgico (oftalmólogo, neurocirujano)</li>
                      <li>• Realiza cirugías que requieren magnificación</li>
                      <li>• Ubicación en zona de alto poder adquisitivo</li>
                      <li>• <span className="text-white font-semibold">Señal más fuerte:</span> refiere pacientes quirúrgicos a otras clínicas por falta de equipo</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-white mb-2">Canales por orden de efectividad</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-emerald-400/10 text-emerald-400">#1 WhatsApp Business</Badge>
                      <Badge className="bg-sky-400/10 text-sky-400">#2 Visita directa</Badge>
                      <Badge className="bg-slate-400/10 text-slate-400">#3 LinkedIn</Badge>
                      <Badge className="bg-slate-400/10 text-slate-400">#4 Email (2-5% respuesta)</Badge>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 rounded-lg p-4 border-l-4 border-sky-400">
                    <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-sky-400" />
                      Script de WhatsApp
                    </h4>
                    <p className="text-sm text-slate-300 italic">
                      &quot;Dr./Dra. [Nombre], buenas tardes. Soy [Nombre] de COINDISSA, distribuidor autorizado de Leica Microsystems en México. Sabemos que [Nombre clínica] realiza cirugías oftalmológicas de alto nivel y queremos presentarle una solución que ha permitido a centros veterinarios como UC Davis reducir 20% el costo por procedimiento<SourceRef number={8} /> y ampliar su oferta de servicios. ¿Le comparto un video de 2 minutos del microscopio Leica M220 en cirugía de cataratas canina?&quot;
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-white mb-2">Rutas de prospección en CDMX</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-amber-400" />
                        <span><span className="font-semibold">Ruta 1:</span> Polanco → Lomas → Interlomas</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-amber-400" />
                        <span><span className="font-semibold">Ruta 2:</span> Condesa → Del Valle → Coyoacán</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-amber-400" />
                        <span><span className="font-semibold">Ruta 3:</span> San Jerónimo → Pedregal → Tlalpan</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-amber-400" />
                        <span><span className="font-semibold">Ruta 4:</span> Santa Fe → Satélite → Naucalpan</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-white mb-2">Congresos clave</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• <span className="text-amber-400 font-semibold">Congreso Nacional AMMVEPE</span> — el más importante para este target
                        <div className="text-slate-400 ml-4 mt-1">Oficina en San Ángel, CDMX · Tel: 55 1313 7380</div>
                      </li>
                      <li>• <span className="font-semibold text-white">COMVET Mx</span> — Expo Guadalajara, 27-29 abril 2026</li>
                      <li>• <span className="font-semibold text-white">Convención Nacional FedMVZ</span> — enero, CINTERMEX Monterrey</li>
                      <li>• LAVECCS (emergencias, rotatorio en LATAM)</li>
                    </ul>
                  </div>

                  <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                    <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                      <Award className="h-4 w-4 text-amber-400" />
                      Estrategia KOL: Programa &quot;Embajador Leica&quot;
                    </h4>
                    <p className="text-sm text-slate-300 mb-3">
                      Ofrecer a <span className="text-white font-semibold">2-3 oftalmólogos o neurocirujanos veterinarios líderes</span>:
                    </p>
                    <ul className="space-y-1 text-sm">
                      <li>• Acceso preferencial a demos</li>
                      <li>• Formación internacional (Suiza/Alemania)</li>
                      <li>• Participación en congresos</li>
                    </ul>
                    <p className="text-sm text-slate-400 mt-3">
                      A cambio de: testimoniales, referidos y apariciones en eventos COINDISSA
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* FASE 2 */}
            <AccordionItem value="fase2" className="bg-slate-800/50 border-slate-700/50 rounded-lg px-4">
              <AccordionTrigger className="text-white hover:no-underline py-4">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-8 h-8 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold text-sm shrink-0">2</div>
                  <div>
                    <div className="font-semibold">Calificación y discovery</div>
                    <div className="text-sm text-slate-400 font-normal">Preguntas BANT adaptadas a veterinaria premium</div>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-slate-300 pb-4">
                <div className="space-y-6 pl-12">
                  <div>
                    <h4 className="font-semibold text-white mb-3">Preguntas BANT completas</h4>
                    <div className="space-y-4">
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                        <span className="text-amber-400 font-semibold">Budget (Presupuesto)</span>
                        <ul className="mt-2 space-y-1 text-sm">
                          <li>• &quot;¿Su clínica tiene asignado presupuesto para actualización de equipo quirúrgico este año?&quot;</li>
                          <li>• &quot;¿Han explorado opciones de arrendamiento?&quot;</li>
                          <li>• &quot;¿Facturan como persona moral o física con actividad empresarial?&quot; <span className="text-slate-400">(crítico para definir esquema fiscal)</span></li>
                        </ul>
                      </div>
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                        <span className="text-amber-400 font-semibold">Authority (Autoridad)</span>
                        <ul className="mt-2 space-y-1 text-sm">
                          <li>• &quot;¿Usted toma las decisiones de inversión en equipo, o participa alguien más?&quot;</li>
                        </ul>
                        <p className="text-sm text-slate-400 mt-2">En veterinaria privada premium, típicamente el dueño-veterinario ES el decisor.</p>
                      </div>
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                        <span className="text-amber-400 font-semibold">Need (Necesidad)</span>
                        <ul className="mt-2 space-y-1 text-sm">
                          <li>• &quot;¿Qué cirugías realizan actualmente que requieran magnificación?&quot;</li>
                          <li>• &quot;¿Usan lupas quirúrgicas o ya tienen algún microscopio? ¿De qué marca y antigüedad?&quot;</li>
                          <li>• <span className="text-emerald-400 font-semibold">&quot;¿Han tenido que referir pacientes por no contar con equipo especializado?&quot;</span> — <span className="text-slate-400">la más reveladora; un &quot;sí&quot; indica demanda no capturada</span></li>
                        </ul>
                      </div>
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                        <span className="text-amber-400 font-semibold">Timeline (Tiempo)</span>
                        <ul className="mt-2 space-y-1 text-sm">
                          <li>• &quot;¿Para cuándo necesitarían tener el equipo operando?&quot;</li>
                          <li>• &quot;¿Están evaluando también otras marcas?&quot;</li>
                          <li>• &quot;¿Hay alguna expansión de la clínica en proceso?&quot;</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 rounded-lg p-4 border-l-4 border-sky-400">
                    <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-sky-400" />
                      Script para manejo de gatekeepers
                    </h4>
                    <p className="text-sm text-slate-300 italic">
                      &quot;Buenos días, soy [Nombre] de COINDISSA. Le traigo información sobre el microscopio quirúrgico que está transformando la cirugía veterinaria en México. ¿Me podría comunicar con el Dr./Dra. [Nombre] o confirmar el mejor horario para una breve visita?&quot;
                    </p>
                    <p className="text-sm text-slate-400 mt-2">Dejar material impreso de alta calidad con QR que lleve a video de 90 segundos de cirugía de cataratas con Leica.</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-white mb-3">Matriz de calificación</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-emerald-400/5 rounded-lg p-4 border border-emerald-400/20">
                        <h5 className="font-semibold text-emerald-400 mb-2 flex items-center gap-2">
                          <CheckCircle className="h-4 w-4" />
                          Señales positivas
                        </h5>
                        <ul className="space-y-1 text-sm">
                          <li>Realiza cirugías que requieren magnificación</li>
                          <li>Facturación {'>'}MXN 300K/mes</li>
                          <li>Dueño interesado y accesible</li>
                          <li>Refiere pacientes por falta de equipo</li>
                          <li>Pregunta por precio y financiamiento</li>
                          <li>Ubicación premium (Polanco, Santa Fe, etc.)</li>
                        </ul>
                      </div>
                      <div className="bg-red-400/5 rounded-lg p-4 border border-red-400/20">
                        <h5 className="font-semibold text-red-400 mb-2 flex items-center gap-2">
                          <XCircle className="h-4 w-4" />
                          Señales negativas
                        </h5>
                        <ul className="space-y-1 text-sm">
                          <li>Solo consultas generales, sin quirófano</li>
                          <li>Clínica sin especialidades</li>
                          <li>No se puede identificar al decisor</li>
                          <li>&quot;Algún día tal vez&quot; sin urgencia</li>
                          <li>No muestra interés ni hace preguntas</li>
                          <li>Sin infraestructura eléctrica/espacio</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* FASE 3 */}
            <AccordionItem value="fase3" className="bg-slate-800/50 border-slate-700/50 rounded-lg px-4">
              <AccordionTrigger className="text-white hover:no-underline py-4">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-8 h-8 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold text-sm shrink-0">3</div>
                  <div>
                    <div className="font-semibold">Demostración en sitio</div>
                    <div className="text-sm text-slate-400 font-normal">Estructura de demo de 90 minutos</div>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-slate-300 pb-4">
                <div className="space-y-6 pl-12">
                  <div>
                    <h4 className="font-semibold text-white mb-3">Estructura de demo (90 minutos)</h4>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-8 rounded bg-amber-400/20 text-amber-400 flex items-center justify-center font-semibold text-xs shrink-0">10 min</div>
                        <div>
                          <span className="font-semibold text-white">Romper hielo</span>
                          <span className="text-slate-400"> — Conversación sobre la clínica, casos retadores, aspiraciones profesionales</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-8 rounded bg-amber-400/20 text-amber-400 flex items-center justify-center font-semibold text-xs shrink-0">10 min</div>
                        <div>
                          <span className="font-semibold text-white">Presentación del problema</span>
                          <span className="text-slate-400"> — Datos del mercado: oftalmología veterinaria crece 7.5% anual, UC Davis redujo 20% costos con su nuevo Leica<SourceRef number={8} />, clínicas que no inviertan perderán referidos</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-8 rounded bg-amber-400/20 text-amber-400 flex items-center justify-center font-semibold text-xs shrink-0">40 min</div>
                        <div>
                          <span className="font-semibold text-white">Demo hands-on</span>
                          <span className="text-slate-400"> — Permitir al cirujano sentarse, ajustar oculares, probar enfoque y magnificación motorizada. Demostrar iluminación LED, Red Reflex instantáneo, grabación de video HD. Si es posible, simular procedimiento en modelo anatómico.</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-8 rounded bg-amber-400/20 text-amber-400 flex items-center justify-center font-semibold text-xs shrink-0">15 min</div>
                        <div>
                          <span className="font-semibold text-white">Casos de éxito</span>
                          <span className="text-slate-400"> — Presentar caso UC Davis con datos cuantitativos, video testimonial si existe</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-8 rounded bg-amber-400/20 text-amber-400 flex items-center justify-center font-semibold text-xs shrink-0">15 min</div>
                        <div>
                          <span className="font-semibold text-white">Propuesta inicial y siguiente paso</span>
                          <span className="text-slate-400"> — Plantear opciones compra vs. renta, agendar seguimiento</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-900/50 rounded-lg p-4 border-l-4 border-amber-400">
                      <h4 className="font-semibold text-white mb-2">Pitch para venta directa</h4>
                      <p className="text-sm italic text-slate-300">
                        &quot;Dr(a)., el Leica M220 F12 es una inversión que dura <span className="text-amber-400 font-semibold">15-20 años</span>. Con solo 3 cirugías de cataratas mensuales a MXN 25,000, recupera su inversión en menos de 12 meses y todo lo demás es utilidad. Como persona moral, puede deducir la depreciación.&quot;
                      </p>
                    </div>
                    <div className="bg-slate-900/50 rounded-lg p-4 border-l-4 border-sky-400">
                      <h4 className="font-semibold text-white mb-2">Pitch para arrendamiento</h4>
                      <p className="text-sm italic text-slate-300">
                        &quot;Dr(a)., con arrendamiento puro, usted tiene el microscopio operando desde el primer mes con una renta <span className="text-amber-400 font-semibold">100% deducible</span>. No se descapitaliza. Imagínelo así: la renta mensual equivale a UNA cirugía de cataratas. Las demás son utilidad neta.&quot;
                      </p>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* FASE 4 */}
            <AccordionItem value="fase4" className="bg-slate-800/50 border-slate-700/50 rounded-lg px-4">
              <AccordionTrigger className="text-white hover:no-underline py-4">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-8 h-8 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold text-sm shrink-0">4</div>
                  <div>
                    <div className="font-semibold">Propuesta formal</div>
                    <div className="text-sm text-slate-400 font-normal">Contenido y estructura de la propuesta</div>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-slate-300 pb-4">
                <div className="space-y-6 pl-12">
                  <div>
                    <h4 className="font-semibold text-white mb-2">Contenido de la propuesta</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Portada personalizada (COINDISSA + Leica + <span className="text-amber-400">logo de la clínica</span>)</li>
                      <li>• Resumen ejecutivo con necesidades identificadas en discovery</li>
                      <li>• Especificaciones técnicas del modelo recomendado</li>
                      <li>• <span className="font-semibold text-white">Análisis de ROI personalizado</span> con volumen quirúrgico estimado del prospecto</li>
                      <li>• Dos opciones financieras (compra directa y arrendamiento puro)</li>
                      <li>• Alcance de servicio (instalación, capacitación 4-6 horas, garantía, mantenimiento preventivo)</li>
                      <li>• Casos de éxito con datos cuantitativos</li>
                      <li>• Cronograma de implementación</li>
                    </ul>
                  </div>

                  <Card className="bg-slate-900/50 border-l-4 border-l-amber-400 border-slate-700/50">
                    <CardContent className="p-4">
                      <p className="text-sm text-slate-300">
                        <span className="font-semibold text-amber-400">Tip clave:</span> Siempre presentar la inversión como <span className="font-semibold text-white">renta mensual primero</span>, no como precio total — anclar al prospecto en el pago mensual reduce la percepción de costo.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* FASE 5 */}
            <AccordionItem value="fase5" className="bg-slate-800/50 border-slate-700/50 rounded-lg px-4">
              <AccordionTrigger className="text-white hover:no-underline py-4">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-8 h-8 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold text-sm shrink-0">5</div>
                  <div>
                    <div className="font-semibold">Manejo de objeciones</div>
                    <div className="text-sm text-slate-400 font-normal">Las 7 objeciones más comunes con respuestas probadas</div>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-slate-300 pb-4">
                <div className="pl-12">
                  <div className="grid grid-cols-1 gap-4">
                    {objections.map((obj, idx) => (
                      <div key={idx} className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                        <div className="font-semibold text-white mb-2">{idx + 1}. {obj.objection}</div>
                        <p className="text-sm text-slate-300">{obj.response}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* FASE 6 */}
            <AccordionItem value="fase6" className="bg-slate-800/50 border-slate-700/50 rounded-lg px-4">
              <AccordionTrigger className="text-white hover:no-underline py-4">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-8 h-8 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold text-sm shrink-0">6</div>
                  <div>
                    <div className="font-semibold">Cierre</div>
                    <div className="text-sm text-slate-400 font-normal">Señales de compra y técnicas de cierre</div>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-slate-300 pb-4">
                <div className="space-y-6 pl-12">
                  <div>
                    <h4 className="font-semibold text-white mb-2">Señales de compra a detectar</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Pregunta por precio específico u opciones de pago</li>
                      <li>• Pregunta <span className="text-amber-400 font-semibold">&quot;¿cuándo podrían instalarlo?&quot;</span></li>
                      <li>• Invita a otro socio o al contador</li>
                      <li>• Toma fotos del microscopio durante la demo</li>
                      <li>• Pregunta por especificaciones de espacio eléctrico/instalación</li>
                      <li>• Repite comentarios positivos sobre calidad de imagen</li>
                      <li>• Pide referencias de otros veterinarios que lo usen</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-white mb-3">4 Técnicas de cierre con scripts</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                        <span className="text-amber-400 font-semibold text-sm">Cierre por alternativa:</span>
                        <p className="text-sm text-slate-300 mt-1 italic">&quot;¿Le funciona mejor el esquema de compra directa o el arrendamiento puro?&quot;</p>
                        <p className="text-xs text-slate-400 mt-1">Funciona porque asume la decisión de comprar y solo negocia el cómo.</p>
                      </div>
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                        <span className="text-amber-400 font-semibold text-sm">Cierre por urgencia legítima:</span>
                        <p className="text-sm text-slate-300 mt-1 italic">&quot;Tenemos una unidad disponible para entrega inmediata. El siguiente lote tiene lead time de 8-12 semanas. Si cerramos esta semana, podría estar operando en 15 días.&quot;</p>
                      </div>
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                        <span className="text-amber-400 font-semibold text-sm">Cierre por prueba:</span>
                        <p className="text-sm text-slate-300 mt-1 italic">&quot;Si los números del ROI se confirman y su contador valida el beneficio fiscal, ¿estaríamos listos para proceder?&quot;</p>
                      </div>
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                        <span className="text-amber-400 font-semibold text-sm">Cierre por siguiente paso:</span>
                        <p className="text-sm text-slate-300 mt-1 italic">&quot;Lo que sigue es que nuestro ingeniero visite su quirófano para la evaluación técnica de instalación. ¿Le funciona jueves o viernes?&quot;</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-white mb-3">Ciclo de venta estimado</h4>
                    <div className="space-y-3">
                      {saleCycles.map((cycle, idx) => (
                        <div key={idx} className="flex items-center gap-4">
                          <div className="w-28 text-sm text-slate-300 shrink-0">{cycle.model}</div>
                          <div className="flex-1 bg-slate-700/30 rounded-full h-6 overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full flex items-center justify-end px-3"
                              style={{ width: `${cycle.width}%` }}
                            >
                              <span className="text-xs font-semibold text-slate-950">{cycle.weeks}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* FASE 7 */}
            <AccordionItem value="fase7" className="bg-slate-800/50 border-slate-700/50 rounded-lg px-4">
              <AccordionTrigger className="text-white hover:no-underline py-4">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-8 h-8 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold text-sm shrink-0">7</div>
                  <div>
                    <div className="font-semibold">Posventa y crecimiento</div>
                    <div className="text-sm text-slate-400 font-normal">Plan de 90 días, referidos y upselling</div>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-slate-300 pb-4">
                <div className="space-y-6 pl-12">
                  <div>
                    <h4 className="font-semibold text-white mb-3">Plan de los primeros 90 días</h4>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Badge className="bg-amber-400/10 text-amber-400 shrink-0">Semana 1</Badge>
                        <span className="text-sm">Instalación por ingeniero certificado COINDISSA, capacitación inicial al cirujano y equipo (4-6 hrs), entrega de manual en español, llamada de seguimiento a las 48 horas</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Badge className="bg-amber-400/10 text-amber-400 shrink-0">Sem 2-4</Badge>
                        <span className="text-sm">Visita técnica de verificación, segunda sesión de capacitación avanzada, WhatsApp de seguimiento preguntando por primera cirugía realizada</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Badge className="bg-amber-400/10 text-amber-400 shrink-0">Mes 2</Badge>
                        <span className="text-sm">Llamada mensual, envío de contenido de valor (artículos sobre técnicas con microscopio), solicitar documentación de un caso para testimonial</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Badge className="bg-amber-400/10 text-amber-400 shrink-0">Mes 3</Badge>
                        <span className="text-sm">Revisión de satisfacción formal, presentación de programa de mantenimiento preventivo, activación del programa de referidos, exploración de oportunidades de upselling</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 rounded-lg p-4 border-l-4 border-amber-400">
                    <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-amber-400" />
                      Script de conversión renta → compra (Mes 12)
                    </h4>
                    <p className="text-sm text-slate-300 italic">
                      &quot;Dr(a)., su contrato cumple un año. En estos 12 meses ha realizado X cirugías generando aproximadamente MXN Y en ingresos. ¿Ha considerado adquirir el microscopio a valor residual? El pago sería significativamente menor que un equipo nuevo y usted ya conoce su rendimiento.&quot;
                    </p>
                    <p className="text-sm text-slate-400 mt-2">Ofrecer aplicación de rentas pagadas como parte del precio de compra cuando el esquema lo permita.</p>
                  </div>

                  <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                    <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                      <Award className="h-4 w-4 text-amber-400" />
                      Programa de referidos &quot;Club Leica Veterinario&quot;
                    </h4>
                    <p className="text-sm text-slate-300 mb-3">Por cada referido que resulte en venta o renta:</p>
                    <ul className="space-y-1 text-sm">
                      <li>• 1 año de mantenimiento preventivo gratuito</li>
                      <li>• <span className="font-semibold text-white">ó</span> descuento del 10% en accesorios</li>
                      <li>• <span className="font-semibold text-white">ó</span> invitación VIP a congreso de Leica Microsystems</li>
                    </ul>
                    <p className="text-sm text-slate-400 mt-3">Formalizar con formato simple de referido (puede ser por WhatsApp).</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-white mb-2">Oportunidades de upselling/cross-selling</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="text-sm font-semibold text-slate-300 mb-2">Accesorios</h5>
                        <div className="flex flex-wrap gap-2">
                          <Badge className="bg-sky-400/10 text-sky-400">Módulo de asistente</Badge>
                          <Badge className="bg-sky-400/10 text-sky-400">Beam splitter</Badge>
                          <Badge className="bg-sky-400/10 text-sky-400">Cámara HD</Badge>
                          <Badge className="bg-sky-400/10 text-sky-400">Filtros especiales</Badge>
                        </div>
                      </div>
                      <div>
                        <h5 className="text-sm font-semibold text-slate-300 mb-2">Equipos complementarios</h5>
                        <div className="flex flex-wrap gap-2">
                          <Badge className="bg-emerald-400/10 text-emerald-400">Facoemulsificador</Badge>
                          <Badge className="bg-emerald-400/10 text-emerald-400">Láser de diodo</Badge>
                          <Badge className="bg-emerald-400/10 text-emerald-400">Electrorretinógrafo</Badge>
                        </div>
                      </div>
                      <div>
                        <h5 className="text-sm font-semibold text-slate-300 mb-2">Servicios</h5>
                        <div className="flex flex-wrap gap-2">
                          <Badge className="bg-amber-400/10 text-amber-400">Contratos de mantenimiento</Badge>
                          <Badge className="bg-amber-400/10 text-amber-400">Actualizaciones de software</Badge>
                        </div>
                      </div>
                      <div>
                        <h5 className="text-sm font-semibold text-slate-300 mb-2">Formación</h5>
                        <div className="flex flex-wrap gap-2">
                          <Badge className="bg-rose-400/10 text-rose-400">Cursos/talleres de microcirugía</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* KPIs Table */}
          <div className="mt-12">
            <h3 className="text-xl md:text-2xl font-semibold text-white mb-6">KPIs del proceso comercial</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-800">
                    <th className="px-4 py-3 text-sm font-semibold text-slate-300">Fase</th>
                    <th className="px-4 py-3 text-sm font-semibold text-slate-300">Métrica</th>
                    <th className="px-4 py-3 text-sm font-semibold text-slate-300">Meta mensual</th>
                  </tr>
                </thead>
                <tbody>
                  {processKPIs.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-slate-900/50" : "bg-slate-800/30"}>
                      <td className="px-4 py-3 text-sm text-white font-medium">{row.fase}</td>
                      <td className="px-4 py-3 text-sm text-slate-300">{row.metrica}</td>
                      <td className="px-4 py-3 text-sm">
                        <Badge className="bg-amber-400/10 text-amber-400">{row.meta}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: INTELIGENCIA DEL COMPRADOR */}
      <section id="comprador" className="py-20 md:py-28 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            Un solo decisor. Ciclo corto. Sensible al ego profesional. Así se le vende.
          </h2>
          
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed mt-6 max-w-4xl">
            En veterinaria privada premium mexicana, el <span className="font-semibold text-white">dueño-veterinario es el decisor</span>. No hay comité de compras. Tiene 38-55 años, formación UNAM, y su motivación principal es ser referencia nacional.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {/* Card 1 - Perfil del decisor */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-400/10">
                    <Users className="h-5 w-5 text-amber-400" />
                  </div>
                  <CardTitle className="text-lg text-white">Perfil del decisor</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <span className="font-semibold text-white">Edad:</span>
                  <span className="text-slate-300"> 38-55 años</span>
                </div>
                <div>
                  <span className="font-semibold text-white">Formación:</span>
                  <span className="text-slate-300"> UNAM-FMVZ o equivalentes, frecuentemente con especialización en el extranjero (residencias ACVO en EE.UU. o Europa)</span>
                </div>
                <div>
                  <span className="font-semibold text-white">Motivaciones:</span>
                  <span className="text-slate-300"> Excelencia clínica, diferenciación competitiva, legado profesional, ser referencia nacional, atracción de casos de referencia</span>
                </div>
                <div>
                  <span className="font-semibold text-white">Dato cultural:</span>
                  <span className="text-slate-300"> En muchas clínicas premium, el/la <span className="text-amber-400">cónyuge participa en decisiones financieras</span> importantes</span>
                </div>
              </CardContent>
            </Card>

            {/* Card 2 - Cómo se informan */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-sky-400/10">
                    <Target className="h-5 w-5 text-sky-400" />
                  </div>
                  <CardTitle className="text-lg text-white">Cómo se informan</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-amber-400 shrink-0" />
                  <span><span className="font-semibold text-white">Congresos</span> — AMMVEPE es el más importante</span>
                </div>
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-4 w-4 text-amber-400 shrink-0" />
                  <span><span className="font-semibold text-white">Grupos de WhatsApp</span> por especialidad — canales poderosos de influencia peer-to-peer</span>
                </div>
                <div className="flex items-center gap-3">
                  <Eye className="h-4 w-4 text-amber-400 shrink-0" />
                  <span><span className="font-semibold text-white">Instagram/Facebook</span> — publican casos quirúrgicos, equipo nuevo</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span><span className="font-semibold text-emerald-400">Recomendaciones de colegas</span> — factor de influencia #1</span>
                </div>
                <Separator className="bg-slate-700/50" />
                <div>
                  <span className="font-semibold text-amber-400">KOLs a cultivar:</span>
                  <ul className="mt-2 space-y-1 text-slate-300">
                    <li>• Dra. Aytzeé Piñón (Animal Home, doctorado en oftalmología veterinaria)</li>
                    <li>• Especialistas de Oftalvet y EyeCare</li>
                    <li>• Profesores de la FMVZ-UNAM</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Card 3 - Financiamiento */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-400/10">
                    <DollarSign className="h-5 w-5 text-emerald-400" />
                  </div>
                  <CardTitle className="text-lg text-white">Financiamiento</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <Badge className="bg-amber-400/10 text-amber-400 shrink-0">35-45%</Badge>
                  <span className="text-slate-300">Arrendamiento puro — el esquema de mayor crecimiento</span>
                </div>
                <div className="flex items-start gap-2">
                  <Badge className="bg-sky-400/10 text-sky-400 shrink-0">20-30%</Badge>
                  <span className="text-slate-300">Crédito bancario</span>
                </div>
                <div className="flex items-start gap-2">
                  <Badge className="bg-emerald-400/10 text-emerald-400 shrink-0">15-25%</Badge>
                  <span className="text-slate-300">Fondos propios</span>
                </div>
                <div className="flex items-start gap-2">
                  <Badge className="bg-slate-400/10 text-slate-400 shrink-0">10-15%</Badge>
                  <span className="text-slate-300">Financiamiento directo del distribuidor</span>
                </div>
                <div className="mt-4">
                  <span className="text-slate-400 text-xs">Empresas de leasing: </span>
                  <span className="text-slate-300 text-xs">LeaseMD (3,000+ médicos), Lendi Smart Leasing, Prolife Medica</span>
                </div>
              </CardContent>
            </Card>

            {/* Card 4 - Ciclos de venta */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-400/10">
                    <Clock className="h-5 w-5 text-amber-400" />
                  </div>
                  <CardTitle className="text-lg text-white">Ciclos de venta</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="space-y-3">
                  {saleCycles.map((cycle, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-300">{cycle.model}</span>
                        <span className="text-amber-400 font-semibold">{cycle.weeks}</span>
                      </div>
                      <div className="w-full bg-slate-700/30 rounded-full h-2">
                        <div 
                          className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full"
                          style={{ width: `${cycle.width}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <Separator className="bg-slate-700/50" />
                <div className="text-sm">
                  <span className="font-semibold text-white">Aceleradores:</span>
                  <span className="text-slate-300"> Demo en congreso, visita a clínica con equipo instalado, financiamiento pre-aprobado</span>
                </div>
                <div className="text-sm">
                  <span className="font-semibold text-white">Retrasadores:</span>
                  <span className="text-slate-300"> Tipo de cambio desfavorable, temporada fiscal post-declaración, remodelación pendiente</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SECTION 8: CTA FINAL */}
      <section id="accion" className="py-20 md:py-28 bg-slate-950 border-t border-amber-400/30">
        <div className="max-w-4xl mx-auto px-6 md:px-8 lg:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            La ventana existe hoy. Mañana alguien más la verá.
          </h2>
          
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed mt-6 max-w-3xl mx-auto">
            18 hospitales identificados. Cero competencia. Infraestructura lista. <span className="font-semibold text-white">Ingenieros certificados en CDMX</span>. La recomendación es atacar los 5 prospectos Tier 1 simultáneamente y cerrar <span className="font-semibold text-amber-400">2-3 unidades en los primeros 12 meses</span>. Cada colocación genera efecto dominó en un mercado donde un grupo de WhatsApp puede detonar demanda orgánica.
          </p>

          {/* Urgency KPIs */}
          <div className="grid grid-cols-3 gap-4 mt-10 max-w-2xl mx-auto">
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4">
                <div className="text-3xl font-bold text-amber-400">5</div>
                <div className="text-xs text-slate-400 mt-1">Prospectos Tier 1 para atacar simultáneamente</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4">
                <div className="text-3xl font-bold text-amber-400">2-3</div>
                <div className="text-xs text-slate-400 mt-1">Unidades a cerrar en primeros 12 meses</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4">
                <div className="text-3xl font-bold text-amber-400">1</div>
                <div className="text-xs text-slate-400 mt-1">Colocación exitosa detonará demanda orgánica</div>
              </CardContent>
            </Card>
          </div>

          <p className="text-sm text-slate-500 mt-10">
            Elaborado por Julia Moreno · Especialista en Rentas · COINDISSA
          </p>
        </div>
      </section>

      {/* SECTION 9: FUENTES Y METODOLOGÍA */}
      <section className="py-16 md:py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-6 md:px-8 lg:px-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-8">
            Fuentes y metodología
          </h2>
          
          <div className="space-y-4">
            {Object.entries(sources).map(([num, source]) => (
              <div key={num} className="flex items-start gap-4">
                <span className="text-amber-400 font-bold text-sm shrink-0">[{num}]</span>
                <div>
                  <span className="font-semibold text-white">{source.name}</span>
                  <span className="text-slate-400"> — {source.detail}</span>
                </div>
              </div>
            ))}
          </div>

          <Card className="mt-8 bg-slate-800/50 border-slate-700/50">
            <CardContent className="p-4">
              <p className="text-sm text-slate-400">
                <span className="font-semibold text-slate-300">Nota metodológica:</span> Los rangos de estimación reflejan diferencias metodológicas entre firmas de investigación. Se presentan rangos completos para transparencia. Los datos de prospectos fueron verificados mediante sitios web oficiales, redes sociales profesionales y bases de datos de certificaciones (AMHVET)<SourceRef number={10} />.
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
            Distribuidor autorizado · Investigación de mercado veterinario premium CDMX · 2026
          </p>
          <Separator className="bg-slate-800 my-6 max-w-xs mx-auto" />
          <p className="text-xs text-slate-600">Documento confidencial — uso interno</p>
        </div>
      </footer>
    </div>
  )
}
