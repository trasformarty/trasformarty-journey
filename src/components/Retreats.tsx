import { useLocation } from "react-router-dom";
import { getLanguageFromPath } from "@/lib/language";
import { Reveal } from "./Reveal";

const RETREATS_COPY = {
  en: {
    title: "Retreats",
    subtitle: "Different ways to come back to yourself.",
    cta: "Discover more",
    cards: [
      { title: "TU", subtitle: "Where the Body Remembers.", format: "Five-day retreat experience", location: "Italy · May 2027", description: "An immersive journey through the body, nature, movement, touch and relationship. A space to return to your sensitivity, recognise your resources and rediscover something to carry into everyday life.", href: "/retreats" },
      { title: "One to One", subtitle: "A journey of your own.", format: "Personalised retreat experience", location: "Ibiza · Or wherever you are", description: "Several days of individual accompaniment, shaped together. Through the body, movement, touch and listening, we will explore your patterns, discover new possibilities for transformation and recognise the resources you already have but may not always see. Time dedicated to you and the moment of life you are navigating.", href: "#contact" },
    ],
  },
  it: {
    title: "Retreats",
    subtitle: "Modi diversi per ritornare a te.",
    cta: "Scopri di più",
    cards: [
      { title: "TU", subtitle: "Dove il corpo ricorda.", format: "Five-day retreat experience", location: "Italia · Maggio 2027", description: "Un’esperienza immersiva attraverso il corpo, la natura, il movimento, il tocco e la relazione. Uno spazio per ritornare alla propria sensibilità, riconoscere le proprie risorse e riscoprire qualcosa da portare nella vita di tutti i giorni.", href: "/it/retreats" },
      { title: "One to One", subtitle: "Un viaggio tutto tuo.", format: "Personalised retreat experience", location: "Ibiza · Oppure nel luogo in cui ti trovi", description: "Un’esperienza individuale di più giorni, da costruire insieme, lavorando a stretto contatto. Attraverso il corpo, il movimento, il tocco e l’ascolto, andremo a osservare le tue dinamiche, esplorare nuove possibilità di trasformazione e riconoscere quelle risorse che hai già a disposizione, ma che non sempre riesci a vedere. Un tempo dedicato a te e al momento della vita che stai attraversando.", href: "#contact" },
    ],
  },
};

export const Retreats = () => {
  const location = useLocation();
  const language = getLanguageFromPath(location.pathname);
  const copy = RETREATS_COPY[language];

  return (
    <section id="retreats" className="py-10 md:py-14 bg-forest-deep text-ivory relative overflow-hidden" aria-label={copy.title}>
      <div className="container-soft relative">
        <Reveal className="text-center mb-5 md:mb-6">
          <h2 className="font-serif text-4xl md:text-6xl leading-tight">{copy.title}</h2>
          <p className="font-serif italic text-xl md:text-3xl text-ivory/85 mt-1">{copy.subtitle}</p>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 md:gap-6 items-stretch">
          {copy.cards.map((card, index) => (
            <Reveal key={card.title} className="h-full">
              <article className={`h-full flex flex-col overflow-hidden rounded-lg text-forest-deep ${index === 0 ? "bg-[#eee8dd]" : "bg-[#dce5dc]"}`}>
                <div aria-hidden="true" className={`aspect-[4/3] w-full ${index === 0 ? "bg-[#d8d0c2]" : "bg-[#b9cbc0]"}`} />
                <div className="flex flex-col flex-1 p-6 md:p-8">
                  <p className="eyebrow text-forest/65 mb-3">{card.location}</p>
                  <h3 className="font-serif text-4xl md:text-5xl leading-tight">{card.title}</h3>
                  <p className="font-serif italic text-xl md:text-2xl text-forest/80 mt-1">{card.subtitle}</p>
                  <p className="text-sm font-medium mt-4">{card.format}</p>
                  <p className="text-base leading-relaxed text-forest/85 mt-3 mb-6">{card.description}</p>
                  <a href={card.href} className="mt-auto self-start inline-flex items-center rounded-full border border-forest/50 px-6 py-3 text-sm hover:bg-forest-deep hover:text-ivory transition-colors duration-500">{copy.cta}</a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Retreats;
