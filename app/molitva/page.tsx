import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import RussianOrthodoxCross from "@/components/RussianOrthodoxCross";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "O molitvi: kako se pravilno krstiti i moliti | Manastir Kuveždin",
  description:
    "Slovo o molitvi Patrijarha srpskog Pavla: neprestana molitva, pravilno krsno znamenje i zajednička molitva, uz smernice koje molitve i kada čitati tokom godine.",
  path: "/molitva",
  image: "hram-svetog-save.jpg",
  imageAlt: "Храм Светог Саве у манастиру Кувеждин",
});

const kratkeMolitve = [
  {
    prilika: "На почетку посла",
    molitve: ["Боже, помози!", "Господе, благослови!"],
  },
  {
    prilika: "На крају",
    molitve: ["Слава Ти, Господе!", "Благодарим Ти, Боже!"],
  },
  {
    prilika: "У изненадним неприликама и искушењима",
    molitve: [
      "Господе, спаси!",
      "Боже, милостив буди мени грешнику!",
      "Господе Исусе Христе, Сине Божји, помилуј ме, грешног!",
      "Пресвета Богородице, спаси нас!",
    ],
  },
] as const;

const tokomGodine = [
  {
    naslov: "Сваки дан у току године",
    text: "Јутарње и вечерње молитве, Свето Писмо (Јеванђеље, Дела апостолска, Посланице) и канони могу се читати сваки дан у току године.",
  },
  {
    naslov: "Акатисти",
    text: "У последњој седмици Великог поста, у којој се сећамо страдања Господа нашег Исуса Христа за нас, боље је не читати акатисте, будући да они човеку буде радосна осећања. Акатист се иначе може читати одмах после јутарњег или вечерњег правила.",
  },
  {
    naslov: "Псалтир",
    text: "Псалтир у дому не би требало читати само у периоду од Великог четвртка до Томине недеље (прва недеља после Пасхе), када се он не чита ни у храмовима.",
  },
  {
    naslov: "Велике (земне) метаније",
    text: "Велике метаније не би требало савршавати недељом, на велике црквене празнике, као ни у периоду од Великог четвртка до Педесетнице.",
  },
  {
    naslov: "Мале (појасне) метаније",
    text: "Мале метаније могу се савршавати сваки дан у току године.",
  },
] as const;

function SectionHeading({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="mt-12 mb-8 flex items-baseline gap-4">
      <span className="font-serif text-5xl leading-none text-[#C9A84C]/50">{number}</span>
      <h2 className="font-serif text-3xl text-[#6B1A1A] md:text-4xl">{children}</h2>
    </div>
  );
}

function Paragraph({ children }: { children: React.ReactNode }) {
  return <p className="font-serif text-lg leading-8 text-[#6B1A1A] md:text-xl md:leading-9">{children}</p>;
}

export default function MolitvaPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <SiteNav />

      <section className="relative overflow-hidden bg-[#2C0808]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "url(/ornament-2.svg)",
            backgroundRepeat: "repeat-x",
            backgroundSize: "auto 100%",
            backgroundPosition: "center",
          }}
        />
        <div className="container relative mx-auto flex min-h-[320px] flex-col items-center justify-center px-6 py-16 text-center md:py-20">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-px w-8 bg-[#C9A84C]" />
            <RussianOrthodoxCross size={24} />
            <div className="h-px w-8 bg-[#C9A84C]" />
          </div>
          <p className="mb-4 text-[10px] tracking-[0.25em] text-[#C9A84C] uppercase">
            О молитви
          </p>
          <h1 className="font-serif text-[#F5EDD8]">Слово о молитви</h1>
          <p className="mt-4 text-sm tracking-[0.18em] text-[#C9A84C]/80 uppercase">
            Патријарх српски Павле
          </p>
        </div>
      </section>

      <main className="container mx-auto max-w-5xl px-6 py-16">
        <section className="border-b border-[#6B1A1A]/15 pb-16" id="slovo">
          <div className="grid gap-10 md:grid-cols-[240px_1fr] md:items-start">
            <figure className="mx-auto w-full max-w-[240px]">
              <div className="border border-[#C9A84C]/40 bg-[#FBF7EE] p-2">
                <Image
                  src="/zakon-boziji/patrijarh-pavle.jpg"
                  alt="Портрет блаженопочившег Патријарха српског Павла са патријарашким жезлом"
                  width={297}
                  height={400}
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-center text-[10px] tracking-wider text-[#8D6A2B] uppercase">
                Блаженопочивши Патријарх српски Павле
              </figcaption>
            </figure>

            <div className="space-y-6">
              <p className="font-serif text-xl leading-9 text-[#6B1A1A] md:text-2xl md:leading-10">
                Молитва је побожно управљање душе човекове Богу, или беседа срца
                са Богом, кроз коју, представљајући невидљивог Бога пред собом,
                човек излива пред Њим осећања своје душе.
              </p>
              <Paragraph>
                Она је уздизање ума и срца Богу; њоме човек узлеће у хорове
                анђела и постаје учесник њиховог блаженства. Молитва гони
                непријатеље именом Христовим, јер јачег од овог средства нема ни
                на небу ни на земљи.
              </Paragraph>
              <Paragraph>
                Потребно је молити се не само тада, када се осећамо расположени
                за молитву, него молити се и тада, када немамо тежње ни наклоности
                за молитву, када нас леност, сан, заборав и остало, удаљује од
                молитве. „Када управљаш ум и мисли ка небу“, вели Свети Макарије
                Велики, „и хоћеш да се сјединиш са Господом, тада велико мноштво
                злих духова као црни облак надносе се над тобом да би ти спречили
                пут ка небу“. Ако, не гледајући на све ово тамно збориште
                препрека, принуђујемо себе и боримо се са собом у молитви, таква молитва
                узлеће на небо да би стала пред престо Господњи.
              </Paragraph>
              <Paragraph>
                Ноћ је врло подесна за усамљену молитву. Тада се све стишава,
                умирује, а молитва која се узноси Богу у ноћној тишини из дубине
                срца, бива услишена и на душу се спушта двострука благодат Божја.
                За време такве молитве свезлобни враг са нарочито великом силом
                устаје и удара у богомољце многим искушавањем, страхом и
                напастима, но тада се и благодат Божја умножава ради духовне
                помоћи.
              </Paragraph>
            </div>
          </div>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="neprestano">
          <SectionHeading number="I">Молите се непрестано</SectionHeading>

          <div className="space-y-6">
            <Paragraph>
              „Непрестано молите се“ рекао је свети апостол, да не паднете у
              напаст. Непрестана молитва састоји се у томе, не само да се ми
              свагда молимо, већ стално Бога да се сећамо и осећамо Га увек пред
              собом како гледа на сва дела, намере и помисли наше. Према томе,
              дивна је навика обраћати се Господу од срца и кратким молитвама у
              свакој прилици и послу.
            </Paragraph>

            <div className="grid gap-4 md:grid-cols-3">
              {kratkeMolitve.map(({ prilika, molitve }) => (
                <div
                  key={prilika}
                  className="border border-[#6B1A1A]/10 bg-[#FBF7EE] px-6 py-5"
                >
                  <p className="mb-3 text-[10px] tracking-wider text-[#8D6A2B] uppercase">
                    {prilika}
                  </p>
                  <ul className="space-y-2 font-serif text-lg leading-7 text-[#6B1A1A]">
                    {molitve.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="krsno-znamenje">
          <SectionHeading number="II">Како се правилно крсти?</SectionHeading>

          <div className="space-y-6">
            <Paragraph>
              Не можемо да пропустимо без пажње ни то, да се при молитви треба
              ограђивати крсним знамењем. Прекрстити се треба правилно, а не као
              они који, као да се стиде крста Господњега, па мотају пред лицем и
              грудима, ни прсте правилно не сложивши, ни метнувши их где је
              одређено. Немарно стављање Крста на себе ожалошћава Господа, и
              богомољцу се узима за грех. Такав Крст не само да нема никакве силе,
              но још радује ђаволе, јер тада није најстрашније оружје против њих.
            </Paragraph>

            <figure className="border border-[#C9A84C]/40 bg-[#FBF7EE] p-2 md:p-3">
              <Image
                src="/molitva/pravilno-krsno-znamenje.webp"
                alt="Осењивање крсним знаком: три сложена прста десне руке; правилно (чело, стомак, десно па лево раме) радост је анђелима, а обрнути крст радост демонима"
                width={1260}
                height={768}
                sizes="(min-width: 1024px) 976px, 100vw"
                className="h-auto w-full"
              />
            </figure>

            <Paragraph>
              Грешник се не плаши толико места казне, колико ђаво дрхће од Крста и
              у страху бежи, не смејући ни да погледа на његову силу (јер је сила
              Крста сам Господ Исус Христос) који га пече као огањ. Наоружавши се
              светим Крстом мученици су ишли без страха на најужасније муке.
              Светитељи су силом Крста Христовога исцељивали болесне, васкрсавали
              мртве, без опасности испијали отров, пролазили кроз огањ и воду.
            </Paragraph>
          </div>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="zajednicka-molitva">
          <SectionHeading number="III">Важност заједничке молитве</SectionHeading>

          <div className="space-y-6">
            <Paragraph>
              Но молећи се Богу појединачно, насамо, по наредби Господњој (Мат.
              6, 6), не треба сматрати да је то довољно. У разним приликама и
              потребама живота: рођењу, смрти, женидби, градњи дома, сетви,
              поласку на дужи пут, болести итд., поред личне молитве, треба се
              обраћати благодатној и молитвеној помоћи цркве и свештеника, јер
              Свето Писмо и на то упућује (Јак. 5, 14).
            </Paragraph>
            <Paragraph>
              Уз то не заборављати редовно учествовање на заједничкој молитви у
              светом храму, што су вршили апостоли и сви свети (Дап. 1, 14; 12,
              12), јер је и то воља Божја (Мат. 18, 20).
            </Paragraph>
          </div>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="bolesti-i-nedace">
          <SectionHeading number="IV">Молитва у болестима и недаћама</SectionHeading>

          <div className="space-y-6">
            <Paragraph>
              <strong>Болести и остале несреће наше последица су греха.</strong>{" "}
              Зато смо дужни молити Господа да нам опрости грехове, да би заједно
              са тим исцелио нас и од телесних болести и несрећа земаљских. Када
              Бог пусти глад, рат, кише у невреме, суше, град, земљотресе и
              остало, то долази од <strong>греха народа.</strong>
            </Paragraph>
            <Paragraph>
              <strong>Зато узрок свих зала лежи у нама самима.</strong>
            </Paragraph>

            <blockquote className="border-l-4 border-[#C9A84C] bg-[#FBF7EE] px-6 py-5 font-serif text-xl leading-9 text-[#6B1A1A] md:text-2xl md:leading-10">
              <p>
                <strong>
                  <em>Мучи ли се ко међу вама, нека се моли Богу</em>
                </strong>{" "}
                <span className="whitespace-nowrap text-lg md:text-xl">(Јаковљ. 5, 13).</span>
              </p>
            </blockquote>

            <Paragraph>
              Зато за човека у тузи нема бољега утешитеља од молитве. Када
              разговор са другим ублажава и разгони жалост, утолико више то ће се
              постићи у разговору са самим Творцем, правим утешитељем душе.
            </Paragraph>

            <div className="border border-[#C9A84C]/40 bg-[#FBF7EE] px-6 py-8 text-center">
              <p className="font-serif text-lg leading-8 text-[#6B1A1A]">
                Треба се често вежбати у умној молитви:
              </p>
              <p className="mt-3 font-serif text-2xl leading-9 font-semibold text-[#6B1A1A] italic md:text-3xl md:leading-10">
                Господе Исусе Христе, Сине Божији, помилуј ме грешног!
              </p>
            </div>
          </div>
        </section>

        <section className="pb-4" id="tokom-godine">
          <SectionHeading number="V">
            Које молитве и када у току године читати
          </SectionHeading>
          <p className="-mt-4 mb-8 text-[10px] tracking-wider text-[#6B5C4C] uppercase">
            Практичне смернице - овај део није из беседе Патријарха Павла
          </p>

          <div className="border-t border-[#6B1A1A]/15">
            {tokomGodine.map(({ naslov, text }) => (
              <div
                key={naslov}
                className="grid gap-2 border-b border-[#6B1A1A]/15 py-5 md:grid-cols-[260px_1fr] md:gap-8"
              >
                <h3 className="font-serif text-xl text-[#6B1A1A]">{naslov}</h3>
                <p className="font-serif text-lg leading-8 text-[#6B1A1A]">{text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
