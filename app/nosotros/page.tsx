import Subpage from "../components/Subpage";

export default function NosotrosPage() {
  return (
    <Subpage
      active="nosotros"
      eyebrow="Quiénes somos"
      title="Experiencia que conecta"
      accent="oportunidades."
      intro="Somos un equipo especializado en comercio exterior que acompaña a empresas y emprendedores durante todo el proceso de importación."
      cards={[
        { icon: "◎", title: "Nuestra misión", text: "Simplificar el comercio internacional con procesos claros, asesoramiento cercano y soluciones eficientes." },
        { icon: "◇", title: "Nuestra visión", text: "Ser un socio estratégico de referencia para empresas que buscan crecer conectándose con nuevos mercados." },
        { icon: "✓", title: "Nuestros valores", text: "Trabajamos con transparencia, responsabilidad y foco en los resultados de cada operación." },
      ]}
      secondaryTitle="Un equipo que acompaña cada decisión"
      secondaryText="Combinamos conocimiento operativo, una red internacional de contactos y seguimiento personalizado para reducir riesgos y mejorar resultados."
      secondaryItems={["Atención personalizada", "Información clara en cada etapa", "Seguimiento de origen a destino", "Compromiso con tiempos y costos"]}
    />
  );
}
