import Subpage from "../components/Subpage";

export default function ServiciosPage() {
  return (
    <Subpage
      active="servicios"
      eyebrow="Nuestros servicios"
      title="Gestionamos cada etapa"
      accent="de tu importación."
      intro="Centralizamos proveedores, logística, documentación y aduana para que tu empresa pueda importar con mayor previsibilidad."
      cards={[
        { icon: "◇", title: "Importación de productos", text: "Planificamos y coordinamos la operación completa.", items: ["Análisis de viabilidad", "Costeo estimado", "Seguimiento integral"] },
        { icon: "▣", title: "Transporte internacional", text: "Elegimos la alternativa logística adecuada para cada carga.", items: ["Marítimo y aéreo", "Cargas completas o consolidadas", "Coordinación puerta a puerta"] },
        { icon: "▤", title: "Gestión aduanera", text: "Organizamos documentación y despacho para evitar demoras.", items: ["Clasificación arancelaria", "Control documental", "Coordinación con despachantes"] },
        { icon: "⌕", title: "Búsqueda de proveedores", text: "Localizamos y evaluamos fabricantes según tus objetivos.", items: ["Comparación de propuestas", "Validación comercial", "Negociación inicial"] },
      ]}
      secondaryTitle="Un proceso simple, ordenado y transparente"
      secondaryText="Definimos el alcance, estimamos costos, coordinamos la operación y te mantenemos informado hasta la entrega."
      secondaryItems={["Diagnóstico inicial", "Propuesta y planificación", "Ejecución de la operación", "Entrega y cierre documental"]}
    />
  );
}
