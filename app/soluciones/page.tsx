import Subpage from "../components/Subpage";

export default function SolucionesPage() {
  return (
    <Subpage
      active="soluciones"
      eyebrow="Soluciones a medida"
      title="La estrategia adecuada"
      accent="para cada carga."
      intro="Diseñamos alternativas de abastecimiento y logística según el producto, volumen, origen, plazo y presupuesto de tu empresa."
      cards={[
        { icon: "↗", title: "Puerta a puerta", text: "Una gestión centralizada desde el proveedor hasta el destino final." },
        { icon: "▦", title: "Carga consolidada", text: "Opciones eficientes para volúmenes que no completan un contenedor." },
        { icon: "◇", title: "Proyectos especiales", text: "Planificación específica para maquinaria, cargas sensibles o sobredimensionadas." },
        { icon: "⌕", title: "Sourcing internacional", text: "Búsqueda, comparación y evaluación de nuevas fuentes de abastecimiento." },
      ]}
      secondaryId="industrias"
      secondaryTitle="Soluciones para diferentes industrias"
      secondaryText="Adaptamos la operación a los requisitos técnicos y comerciales de cada sector."
      secondaryItems={["Maquinaria y repuestos", "Tecnología y electrónica", "Hogar y consumo", "Textil y accesorios", "Insumos industriales", "Equipamiento comercial"]}
    />
  );
}
