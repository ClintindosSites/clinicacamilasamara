import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import HeroTratamento from "@/components/servicos/HeroTratamento";
import { tratamentos } from "@/data/tratamento";
import ComoFuncionaTratamento from "@/components/servicos/ComoFuncionaTratamento";
import AvaliacaoTratamento from "@/components/servicos/AvaliacaoTratamento";
import FAQTratamento from "@/components/servicos/FAQTratamento";
import AgendamentoTratamento from "@/components/servicos/AgendamentoTratamento";
import Image from "next/image";

type ProdutoPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return tratamentos.map(({ slug }) => ({ slug }));
}

async function buscarTratamento(params: ProdutoPageProps["params"]) {
  const { slug } = await params;
  const tratamento = tratamentos.find(item => item.slug === slug);

  if (!tratamento) {
    notFound();
  }

  return tratamento;
}

export async function generateMetadata({
  params,
}: ProdutoPageProps): Promise<Metadata> {
  const tratamento = await buscarTratamento(params);
  const title = `${tratamento.nome} em Santo Antônio, BH`;
  const description = `${tratamento.descricao} Agende na Clínica Camila Samara, em Belo Horizonte.`;
  const url = `/produto/${tratamento.slug}/`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "Clínica Camila Samara",

      title,
      description,
      url,
      images: [
        {
          url: tratamento.imageOg,
          width: 1200,
          height: 630,
          alt: `${tratamento.nome} na Clínica Camila Samara`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [tratamento.imagem],
    },
  };
}

export default async function ProdutoPage({ params }: ProdutoPageProps) {
  const tratamento = await buscarTratamento(params);
  const outroTratamento = tratamentos.find(
    ({ slug }) => slug !== tratamento.slug
  );

  const mensagem = `Olá! Gostaria de agendar uma sessão de ${tratamento.nome}. Quais horários estão disponíveis?`;
  const whatsappUrl = `https://wa.me/5531987546077?text=${encodeURIComponent(
    mensagem
  )}`;

  return (
    <main>
      <HeroTratamento tratamento={tratamento} whatsappUrl={whatsappUrl} />

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <ComoFuncionaTratamento tratamento={tratamento} />
        <AvaliacaoTratamento slug={tratamento.slug} />
        <FAQTratamento tratamento={tratamento} />

        <AgendamentoTratamento
          tratamento={tratamento}
          whatsappUrl={whatsappUrl}
        />

        {outroTratamento && (
          <section
            aria-labelledby="outro-tratamento-title"
            className="mt-12 border-t border-areia pt-8"
          >
            <h2
              id="outro-tratamento-title"
              className="font-titulo text-2xl font-bold tracking-tight text-cafe sm:text-3xl"
            >
              Conheça também
            </h2>

            <article className="mt-5 grid overflow-hidden rounded-2xl border border-areia bg-marfim sm:grid-cols-[13rem_1fr] lg:grid-cols-[16rem_1fr]">
              <div className="relative aspect-video bg-areia sm:aspect-auto sm:min-h-44">
                <Image
                  src={outroTratamento.imagem}
                  alt={outroTratamento.imagemAlt}
                  fill
                  sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 208px, 256px"
                  className="object-cover"
                />
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="font-titulo text-xl font-bold text-cafe">
                  {outroTratamento.nome}
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-relaxed text-cafe-suave">
                  {outroTratamento.descricao}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <p className="flex flex-wrap items-baseline gap-2">
                    <strong className="text-lg font-bold text-petroleo-escuro">
                      {outroTratamento.preco}
                    </strong>

                    <span className="text-sm text-cafe-suave">
                      por sessão · {outroTratamento.duracao}
                    </span>
                  </p>

                  <Link
                    href={`/produto/${outroTratamento.slug}/`}
                    aria-label={`Ver detalhes de ${outroTratamento.nome}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-petroleo px-4 text-sm font-semibold text-petroleo transition-colors hover:bg-petroleo hover:text-marfim"
                  >
                    Ver tratamento
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          </section>
        )}
      </div>
    </main>
  );
}
