/**
 * ArticuloCafeCacao.tsx
 * Artículo de blog corporativo · Royal Raymi
 * "¿Por qué se le llama cafés especiales al café peruano?"
 *
 * Stack: React + TypeScript + Tailwind CSS (sin dependencias extra).
 * Tipografía: títulos en serif editorial (font-serif), cuerpo en sans.
 *
 * IMÁGENES: coloca los .webp en  public/assets/blog_items/cacao/
 * con estos nombres (o cambia las rutas en CACAOS_NATIVOS):
 *   - cacao_amazonas.webp
 *   - cacao_blanco_piura.webp
 *   - cacao_chuncho_cusco.webp
 *   - cacao_pangoa.webp
 * Proporción recomendada: 4:3 (ej. 800x600), < 150 KB cada una.
 */

import { useState } from "react";
import type { ReactNode } from "react";

/* ───────────────────────── Datos ───────────────────────── */

const TOC = [
  { id: "cafe-especial", label: "¿Qué hace especial a un café?" },
  { id: "caracteristicas-cafe", label: "Características en taza" },
  { id: "comparativa", label: "Convencional vs. especial" },
  { id: "productores", label: "Oportunidad para productores" },
  { id: "cacao-criollo", label: "El cacao criollo en el Perú" },
  { id: "cacaos-nativos", label: "Diversidad cacaotera" },
  { id: "oportunidad-cacao", label: "Del grano al mercado" },
  { id: "precision-criollo", label: "Sobre el término “criollo”" },
];

const ATRIBUTOS_CAFE = [
  { titulo: "Aroma", texto: "Notas florales, frutales, a chocolate, caramelo o cítricos." },
  { titulo: "Sabor", texto: "Dulce, equilibrado y definido." },
  { titulo: "Acidez", texto: "Agradable, brillante y característica del perfil del café." },
  { titulo: "Cuerpo", texto: "La sensación y textura que deja el café en la boca." },
  { titulo: "Uniformidad", texto: "Consistencia de sus características entre una taza y otra." },
  { titulo: "Ausencia de defectos", texto: "Sin sabores desagradables que afecten la calidad." },
];

const COMPARATIVA = [
  {
    criterio: "Comercialización",
    convencional: "Se comercializa principalmente por volumen.",
    especial: "Se comercializa por calidad y atributos diferenciados.",
  },
  {
    criterio: "Perfil en taza",
    convencional: "Puede tener perfiles de taza comunes.",
    especial: "Tiene características sensoriales distintivas.",
  },
  {
    criterio: "Valoración comercial",
    convencional: "Generalmente tiene menor diferenciación comercial.",
    especial: "Puede alcanzar mejores precios.",
  },
  {
    criterio: "Origen y trazabilidad",
    convencional: "Puede proceder de diferentes productores y zonas mezcladas.",
    especial: "Se valora su origen y trazabilidad.",
  },
];

const BENEFICIOS_PRODUCTORES = [
  "Obtener mejores precios por calidad.",
  "Acceder a mercados internacionales.",
  "Diferenciar el origen y la marca.",
  "Promover el desarrollo de pequeños productores.",
  "Generar valor agregado mediante tostado y comercialización.",
];

const ATRIBUTOS_CACAO = [
  { titulo: "Granos", texto: "En algunos materiales genéticos suelen ser claros, blancos o ligeramente violetas." },
  { titulo: "Sabor", texto: "Suave y delicado, con baja intensidad de amargor." },
  { titulo: "Aroma", texto: "Según su origen, notas florales, frutales, a nueces y caramelo." },
  { titulo: "Acidez", texto: "Generalmente moderada y variable." },
  { titulo: "Cultivo", texto: "Más delicado y susceptible a enfermedades que otros grupos de cacao." },
  {
    titulo: "Valor comercial",
    texto: "Puede alcanzar precios superiores con calidad sensorial excepcional, trazabilidad y buena fermentación.",
  },
];

const CACAOS_NATIVOS = [
  {
    nombre: "Cacao nativo de Amazonas",
    region: "Amazonas",
    texto:
      "Se cultiva en Bagua, Utcubamba y Condorcanqui. Destaca por sus características aromáticas y por su importancia genética y cultural. Cuenta con la Denominación de Origen Cacao Amazonas Perú.",
    // [Imagen / Asset: productor con mazorcas de cacao en Amazonas]
    imagen: "/assets/blog_items/cacao/cacao_del_amazonas.webp",
    alt: "Productor cosechando mazorcas de cacao nativo en Amazonas, Perú",
  },
  {
    nombre: "Cacao Blanco o Porcelana de Piura",
    region: "Piura",
    texto:
      "Reconocido por sus almendras de color blanco o crema y por su potencial para la elaboración de chocolates finos.",
    // [Imagen / Asset: mazorca abierta mostrando almendras blancas]
    imagen: "/assets/blog_items/cacao/cacao_blanco_de_piura.webp",
    alt: "Mazorca de cacao blanco de Piura abierta con almendras de color crema",
  },
  {
    nombre: "Cacao Chuncho de Cusco",
    region: "Cusco",
    texto:
      "Cacao nativo del valle de La Convención, reconocido por su diversidad genética y sus cualidades aromáticas.",
    // [Imagen / Asset: mazorcas amarillas sobre granos de cacao]
    imagen: "/assets/blog_items/cacao/cacao_chuncho_de_cusco.webp",
    alt: "Mazorcas de cacao Chuncho del valle de La Convención sobre granos secos",
  },
  {
    nombre: "Cacao Criollo de Montaña de Pangoa",
    region: "Junín",
    texto:
      "Material nativo de Junín que despierta interés por sus características genéticas y su potencial para la chocolatería especializada.",
    // [Imagen / Asset: bowl de vidrio con granos de cacao]
    imagen: "/assets/blog_items/cacao/cacao_de_pangoa.webp",
    alt: "Granos de cacao criollo de montaña de Pangoa en un recipiente de vidrio",
  },
];

const PRODUCTOS_CACAO = [
  "Chocolate premium de origen.",
  "Chocolate con alto porcentaje de cacao.",
  "Nibs de cacao fino.",
  "Coberturas para chocolatería gourmet.",
  "Productos que destaquen su identidad territorial y trazabilidad.",
  "Regalos corporativos y chocolates destinados a la exportación.",
];

/* ───────────────────── Subcomponentes ───────────────────── */

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B58A52]">
      {children}
    </p>
  );
}

function SectionTitle({ id, eyebrow, children }: { id: string; eyebrow?: string; children: ReactNode }) {
  return (
    <header id={id} className="scroll-mt-28">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="font-serif text-3xl leading-tight text-[#3B241C] md:text-4xl">{children}</h2>
      <div className="mt-5 h-px w-16 bg-[#B58A52]" />
    </header>
  );
}

function SubTitle({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h3 id={id} className="scroll-mt-28 font-serif text-2xl leading-snug text-[#3B241C]">
      {children}
    </h3>
  );
}

function Prose({ children }: { children: ReactNode }) {
  return <div className="max-w-prose space-y-5 text-[17px] leading-8 text-[#4A3A33]">{children}</div>;
}

function AttributeGrid({ items }: { items: { titulo: string; texto: string }[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-2xl border border-[#E8DFD3] bg-[#E8DFD3] sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <li key={item.titulo} className="bg-white p-6">
          <span className="font-serif text-sm text-[#B58A52]">{String(i + 1).padStart(2, "0")}</span>
          <p className="mt-2 font-serif text-xl text-[#3B241C]">{item.titulo}</p>
          <p className="mt-2 text-[15px] leading-7 text-[#5C4A42]">{item.texto}</p>
        </li>
      ))}
    </ul>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="max-w-prose space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-4 text-[17px] leading-7 text-[#4A3A33]">
          <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58A52]" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function CacaoImage({ src, alt }: { src: string; alt: string }) {
  const [error, setError] = useState(false);
  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F1EAE0]">
      {!error ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          width={800}
          height={600}
          onError={() => setError(true)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full items-center justify-center p-4 text-center text-xs text-[#9C8676]">
          [Imagen / Asset: {src.split("/").pop()}]
        </div>
      )}
    </div>
  );
}

/* ───────────────────── Componente principal ───────────────────── */

type Props = {
  /** Acción del botón "Explorar la tienda" (ej. navegar a la vista tienda) */
  onGoToShop?: () => void;
  /** Volver al listado de artículos del blog */
  onBack?: () => void;
};

export default function ArticuloCafeCacao({ onGoToShop, onBack }: Props) {
  return (
    <article className="bg-[#FAF7F2] text-[#3B241C]">
      {/* ── Cabecera ── */}
      <header className="border-b border-[#E8DFD3]">
        <div className="mx-auto max-w-4xl px-5 pb-14 pt-16 text-center md:pb-20 md:pt-24">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="mb-10 text-xs font-semibold uppercase tracking-[0.2em] text-[#8A7466] transition-colors hover:text-[#3B241C]"
            >
              ← Volver al blog
            </button>
          )}
          <Eyebrow>Cultura cafetalera y cacao</Eyebrow>
          <h1 className="font-serif text-4xl leading-[1.1] text-[#3B241C] sm:text-5xl md:text-6xl">
            ¿Por qué se le llama “cafés especiales” al café peruano?
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#5C4A42]">
            Calidad, aroma, sabor y origen del café peruano, junto con la riqueza y el potencial del
            cacao criollo y los cacaos nativos del país.
          </p>
          <p className="mt-8 text-xs uppercase tracking-[0.2em] text-[#9C8676]">Royal Raymi · Lectura de 6 min</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:py-20 lg:grid-cols-[220px_1fr] lg:gap-16">
        {/* ── Tabla de contenidos ── */}
        <nav aria-label="Contenido del artículo" className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9C8676]">Contenido</p>
          <ol className="space-y-2.5 border-l border-[#E8DFD3]">
            {TOC.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="-ml-px block border-l border-transparent pl-4 text-sm leading-6 text-[#6B5649] transition-colors hover:border-[#B58A52] hover:text-[#3B241C]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 space-y-20">
          {/* ── Introducción ── */}
          <Prose>
            <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.9] first-letter:text-[#3B241C]">
              El Perú cuenta con una gran diversidad de cafés y cacaos que destacan por sus características
              sensoriales, su origen y su potencial para elaborar productos de alta calidad. En estos mercados,
              el valor no depende únicamente de cuánto se produce, sino también de los atributos que hacen
              único a cada producto y de la historia que puede contarse sobre su procedencia.
            </p>
          </Prose>

          {/* ══════════ PARTE I · CAFÉ ══════════ */}
          <section className="space-y-10">
            <SectionTitle id="cafe-especial" eyebrow="Parte I · Café">
              ¿Qué hace especial a un café?
            </SectionTitle>
            <Prose>
              <p>
                En el Perú, el término <strong className="font-semibold text-[#3B241C]">“café especial”</strong> se
                utiliza para identificar cafés que presentan características superiores y diferenciadas frente al
                café convencional. Su calidad se aprecia principalmente en la taza, a través del aroma, el sabor,
                la acidez y el cuerpo; también importan el origen, el proceso de producción y la trazabilidad.
              </p>
              <p>
                Por eso, un café no es especial únicamente por pertenecer a una variedad determinada o por
                cultivarse en una zona específica. Para distinguirse en el mercado, debe demostrar atributos de
                calidad que puedan reconocerse en la experiencia de quien lo consume.
              </p>
            </Prose>

            <div className="space-y-6">
              <SubTitle id="caracteristicas-cafe">Las características que se reconocen en la taza</SubTitle>
              <AttributeGrid items={ATRIBUTOS_CAFE} />
            </div>

            <div className="space-y-6">
              <SubTitle id="comparativa">Café convencional y café especial: ¿en qué se diferencian?</SubTitle>
              <Prose>
                <p>
                  La diferencia principal está en la forma de valorar y comercializar el producto.
                </p>
              </Prose>

              {/* Tabla — escritorio */}
              <div className="hidden overflow-hidden rounded-2xl border border-[#E8DFD3] bg-white md:block">
                <table className="w-full text-left text-[15px]">
                  <thead>
                    <tr className="border-b border-[#E8DFD3] bg-[#F4EEE5]">
                      <th scope="col" className="w-1/5 px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9C8676]">
                        Criterio
                      </th>
                      <th scope="col" className="px-6 py-4 font-serif text-lg font-normal text-[#6B5649]">
                        Café convencional
                      </th>
                      <th scope="col" className="px-6 py-4 font-serif text-lg font-normal text-[#3B241C]">
                        Café especial
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARATIVA.map((fila) => (
                      <tr key={fila.criterio} className="border-b border-[#F1EAE0] last:border-0">
                        <th scope="row" className="px-6 py-5 align-top text-sm font-semibold text-[#3B241C]">
                          {fila.criterio}
                        </th>
                        <td className="px-6 py-5 align-top leading-7 text-[#6B5649]">{fila.convencional}</td>
                        <td className="bg-[#FBF8F3] px-6 py-5 align-top leading-7 text-[#3B241C]">{fila.especial}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Tarjetas — móvil */}
              <div className="space-y-4 md:hidden">
                {COMPARATIVA.map((fila) => (
                  <div key={fila.criterio} className="rounded-2xl border border-[#E8DFD3] bg-white p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B58A52]">{fila.criterio}</p>
                    <dl className="mt-3 space-y-3 text-[15px] leading-6">
                      <div>
                        <dt className="font-serif text-[#9C8676]">Convencional</dt>
                        <dd className="text-[#6B5649]">{fila.convencional}</dd>
                      </div>
                      <div className="border-t border-[#F1EAE0] pt-3">
                        <dt className="font-serif text-[#3B241C]">Especial</dt>
                        <dd className="text-[#3B241C]">{fila.especial}</dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <SubTitle id="productores">¿Por qué representa una oportunidad para los productores peruanos?</SubTitle>
              <Prose>
                <p>El desarrollo de cafés especiales permite:</p>
              </Prose>
              <CheckList items={BENEFICIOS_PRODUCTORES} />
            </div>
          </section>

          {/* ══════════ PARTE II · CACAO ══════════ */}
          <section className="space-y-10">
            <SectionTitle id="cacao-criollo" eyebrow="Parte II · Cacao">
              El cacao criollo en el Perú
            </SectionTitle>
            <Prose>
              <p>
                El <strong className="font-semibold text-[#3B241C]">cacao criollo</strong> es uno de los tipos de
                cacao más apreciados por sus características aromáticas y su sabor fino y delicado. Estas
                cualidades, junto con su potencial para la elaboración de chocolates de alta calidad, lo convierten
                en un material de interés para la chocolatería especializada.
              </p>
              <p>
                En el Perú, su importancia se relaciona también con la diversidad genética de los cacaos nativos y
                con las posibilidades que ofrecen en el mercado de chocolates finos y de especialidad.
              </p>
            </Prose>

            <div className="space-y-6">
              <SubTitle>¿Cómo se caracteriza el cacao criollo?</SubTitle>
              <AttributeGrid items={ATRIBUTOS_CACAO} />
            </div>

            <div className="space-y-6">
              <SubTitle id="cacaos-nativos">Una muestra de la diversidad cacaotera del Perú</SubTitle>
              <div className="grid gap-6 sm:grid-cols-2">
                {CACAOS_NATIVOS.map((cacao) => (
                  <figure
                    key={cacao.nombre}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8DFD3] bg-white p-3"
                  >
                    <CacaoImage src={cacao.imagen} alt={cacao.alt} />
                    <figcaption className="flex flex-1 flex-col px-3 pb-3 pt-5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B58A52]">
                        {cacao.region}
                      </span>
                      <span className="mt-1.5 font-serif text-xl leading-snug text-[#3B241C]">{cacao.nombre}</span>
                      <span className="mt-2 text-[15px] leading-7 text-[#5C4A42]">{cacao.texto}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <SubTitle id="oportunidad-cacao">Del grano al mercado: oportunidades para el cacao peruano</SubTitle>
              <Prose>
                <p>
                  Las características del cacao criollo y de los cacaos nativos abren posibilidades para
                  desarrollar productos con mayor valor agregado y una identidad propia. Entre ellos destacan:
                </p>
              </Prose>
              <CheckList items={PRODUCTOS_CACAO} />
            </div>

            {/* Nota técnica destacada */}
            <aside
              id="precision-criollo"
              className="max-w-prose scroll-mt-28 rounded-2xl border-l-2 border-[#B58A52] bg-[#F4EEE5] px-6 py-6 md:px-8"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B58A52]">Nota técnica</p>
              <h3 className="mt-2 font-serif text-xl text-[#3B241C]">
                Una precisión importante sobre el término “criollo”
              </h3>
              <p className="mt-3 text-[16px] leading-7 text-[#4A3A33]">
                En el Perú, a veces se utiliza la palabra “criollo” para denominar a cacaos nativos. Sin embargo,
                no todos son genéticamente Criollo puro. Las investigaciones del INIA y de otros investigadores
                muestran una diversidad genética mucho más amplia, por lo que resulta importante identificar el
                material genético antes de comercializarlo bajo la denominación de cacao Criollo.
              </p>
            </aside>
          </section>

          {/* ══════════ CIERRE ══════════ */}
          <section className="space-y-6">
            <SectionTitle id="cierre" eyebrow="Conclusión">
              Calidad y origen: lo que hace único al Perú
            </SectionTitle>
            <Prose>
              <p>
                Tanto el café especial como los cacaos criollos y nativos muestran que el origen, la calidad y la
                trazabilidad pueden convertirse en elementos diferenciadores. Para los productores, trabajar estos
                atributos representa una oportunidad para destacar sus productos, llegar a nuevos mercados y
                construir propuestas con mayor valor agregado.
              </p>
              <p>
                El reto está en reconocer y comunicar aquello que hace particular a cada grano: sus
                características, su procedencia y el cuidado aplicado durante su producción y procesamiento.
              </p>
            </Prose>
          </section>

          {/* ── Llamado a la acción corporativo ── */}
          <section className="rounded-3xl bg-[#3B241C] px-6 py-12 text-center text-[#FAF7F2] md:px-14 md:py-16">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D9B98A]">Royal Raymi</p>
            <h2 className="mx-auto mt-4 max-w-xl font-serif text-3xl leading-tight md:text-4xl">
              Del VRAEM a tu mesa: café y cacao con origen
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[16px] leading-7 text-[#E8DFD3]">
              Descubre nuestros cafés y chocolates elaborados en Ayacucho, con la trazabilidad y el cuidado que
              distinguen a un producto de especialidad.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onGoToShop}
                className="w-full rounded-full bg-[#FAF7F2] px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-[#3B241C] transition-colors hover:bg-white sm:w-auto"
              >
                Explorar la tienda
              </button>
              <a
                href="https://wa.me/51967179747?text=Hola%20Royal%20Raymi%2C%20le%C3%AD%20su%20art%C3%ADculo%20sobre%20caf%C3%A9s%20especiales%20y%20cacao%20criollo%20y%20quisiera%20m%C3%A1s%20informaci%C3%B3n."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full border border-[#D9B98A]/60 px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:border-[#D9B98A] hover:bg-white/5 sm:w-auto"
              >
                Escríbenos por WhatsApp
              </a>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
