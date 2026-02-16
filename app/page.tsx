export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      
      {/* HERO (now smaller) */}
     <section className="h-[20vh] flex items-center justify-center bg-pink-100">

        <h1 className="text-3xl md:text-4xl font-bold text-pink-600 text-center">
          PodoSalud 👣
        </h1>
      </section>

      {/* CONTENT */}
      <div className="max-w-4xl mx-auto p-8">
        <Section
          title="1. Evaluación y diagnóstico básico del pie"
          items={[
            "Revisión de uñas, piel y forma del pie",
            "Detección de uñas encarnadas",
            "Identificación de hongos (onicomicosis)",
            "Tratamiento de callosidades",
            "Verrugas plantares",
            "Pie de atleta",
          ]}
        />

        <Section
          title="2. Corte y cuidado profesional de uñas"
          items={[
            "Corte correcto para evitar uñas encarnadas",
            "Limpieza profunda",
            "Rebaje de uñas gruesas",
            "Tratamiento de uñas deformadas",
          ]}
        />

        {/* keep the rest of your sections here */}
      </div>
    </main>
  );
}

function Section({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <section className="mb-8 bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        {title}
      </h2>
      <ul className="list-disc list-inside space-y-2 text-gray-600">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
