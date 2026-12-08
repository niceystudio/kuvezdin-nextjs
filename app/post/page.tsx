import SiteNav from "@/components/SiteNav";
import RussianOrthodoxCross from "@/components/RussianOrthodoxCross";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";

export const metadata = {
  title: "O postu | Manastir Kuveždin",
  description:
    "Smisao i važnost posta u Pravoslavnoj crkvi, kanoni o postu i reči svetih otaca o uzdržanju u postu i prazničnim danima. Stranica manastira Kuveždin.",
  alternates: {
    canonical: "/post",
  },
};

function SectionHeading({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="mt-12 mb-8 flex items-baseline gap-4">
      <span className="font-serif text-5xl leading-none text-[#C9A84C]/50">{number}</span>
      <h2 className="font-serif text-3xl text-[#6B1A1A] md:text-4xl">{children}</h2>
    </div>
  );
}

function Paragraph({ children }: { children: React.ReactNode }) {
  return <p className="text-base leading-relaxed text-[#4A3C2A]">{children}</p>;
}

function Citat({
  children,
  autor,
  izvor,
}: {
  children: React.ReactNode;
  autor?: string;
  izvor?: string;
}) {
  return (
    <figure className="border-l-4 border-[#C9A84C] bg-[#FBF7EE] px-6 py-6">
      {autor && (
        <figcaption className="mb-3 text-[10px] tracking-wider text-[#8D6A2B] uppercase">
          {autor}
        </figcaption>
      )}
      <blockquote className="font-serif text-lg leading-8 text-[#6B1A1A] md:text-xl md:leading-9">
        {children}
      </blockquote>
      {izvor && <p className="mt-3 text-sm text-[#6B5C4C]">{izvor}</p>}
    </figure>
  );
}

export default function PostPage() {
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
            О посту
          </p>
          <h1 className="font-serif text-[#F5EDD8]">Смисао и важност поста</h1>
        </div>
      </section>

      <main className="container mx-auto max-w-[800px] px-6 py-16">
        <section className="border-b border-[#6B1A1A]/15 pb-16">
          <blockquote className="mx-auto max-w-4xl border border-[#6B1A1A]/10 bg-[#FBF7EE] px-6 py-8 text-center md:px-10 md:py-10">
            <div className="mb-6 flex items-center justify-center gap-3 text-[#C9A84C]">
              <div className="h-px w-10 bg-current/50" />
              <span
                aria-hidden="true"
                className="font-serif text-4xl leading-none text-[#C9A84C]/70"
              >
                &quot;
              </span>
              <div className="h-px w-10 bg-current/50" />
            </div>
            <div className="mx-auto max-w-[30ch] font-serif text-[1.3rem] leading-[2.35rem] text-[#6B1A1A] text-pretty md:max-w-[34ch] md:text-[1.75rem] md:leading-[3.1rem]">
              <p>
                Греши онај ко сматра да пост представља само уздржање од хране.
                Истински пост је удаљавање од зла, обуздавање језика, одбацивање
                гнева, укроћавање похоте, прекидање клевета, лажи и
                клетвопреступљења.
              </p>
            </div>
            <div className="mt-8 flex items-center justify-center gap-3">
              <div className="h-px w-8 bg-[#C9A84C]/40" />
              <p className="text-sm tracking-[0.18em] text-[#8D6A2B] uppercase">
                свети Јован Златоуст
              </p>
              <div className="h-px w-8 bg-[#C9A84C]/40" />
            </div>
          </blockquote>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="vaznost-posta">
          <SectionHeading number="I">Важност поста</SectionHeading>

          <div className="space-y-6">
            <Paragraph>
              О важности поста говори чињеница да је прва заповест дата Богом
              људима Адаму и Еви у рају, била заповест о посту. И сво разнолико
              зло које је касније настало у човечанству било је последица
              нарушавања те заповести.
            </Paragraph>

            <Paragraph>
              Православна Црква још од времена апостолских, савршено јасно
              говори:
            </Paragraph>
            <Citat izvor="Апостолско правило 69">
              „Ко не пости Свету Четрдесетницу, и у току године средом и петком,
              тај да буде одлучен (удаљен) од Цркве.“
            </Citat>
            <Paragraph>Даље исто правило додаје:</Paragraph>
            <Citat>
              „Ако је неко телесно болестан дозвољено му је према својој снази да
              једе храну са уљем и пије вина.“
            </Citat>
            <Paragraph>
              Из наведенога се види да верујуће хришћане нико не може ослободити
              поста (који је сам Исус Христос установио постећи 40 дана у
              пустињи) већ га само може ублажити.
            </Paragraph>

            <Paragraph>
              Велики руски светитељ и подвижник Серафим Саровски, који је живео у
              19. веку, видевши таму у руској души, без обзира на спољашњу моћ и
              славу Руске државе, недвосмислено је говорио:
            </Paragraph>
            <Citat autor="Преподобни Серафим Саровски">
              „Русија гине зато што су руски људи престали да држе пост. Ко не
              пости средом у знак сећања на Јудину издају, и петком у знак
              сећања на Христово распеће, ко не поштује сва четири поста која је
              установила Црква: Велики, Божићни, Успенски и Апостолски - тај није
              хришћанин, ма шта да мисли о себи и да другима говори.“
            </Citat>

            <Paragraph>
              А српска народна песма коју је написао Свети владика Николај
              Велимировић, овако описује трагедију остављања поста од стране
              српског народа:
            </Paragraph>
            <figure className="border border-[#6B1A1A]/10 bg-[#F5EAD6] px-6 py-8 text-center">
              <blockquote className="font-serif text-xl leading-9 text-[#6B1A1A] italic md:text-2xl md:leading-10">
                <p>„Одбацише људи пост, преко пакла паде мост,</p>
                <p>Што је к небу водио док је народ постио.“</p>
              </blockquote>
              <figcaption className="mt-4 text-[10px] tracking-wider text-[#8D6A2B] uppercase">
                Свети владика Николај Велимировић
              </figcaption>
            </figure>

            <Paragraph>
              У наше време посебно јасно се може приметити да није ни најмање
              просто држати пост у породици у којој га ближњи не прихватају, или у
              колективу у ком мало ко пости. Али те потешкоће не поништавају
              потребу верујућих људи за постом и не ослобађају нас ове спасоносне
              хришћанске дисциплине, без обзира у којој средини живели и радили.
            </Paragraph>
          </div>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="sveti-oci">
          <SectionHeading number="II">
            Свети оци о брачним односима у посту и празничним данима
          </SectionHeading>

          <div className="space-y-6">
            <div className="border border-[#6B1A1A]/10 bg-[#F5EAD6] px-6 py-6 md:px-8">
              <p className="font-serif text-xl leading-9 text-[#6B1A1A] italic">
                Не забрањујте се једно другоме, сем по договору привремено, да би
                се предали посту и молитви, па опет да се састанете, да вас сатана
                не искушава вашим неуздржањем.
              </p>
              <p className="mt-3 text-sm text-[#6B5C4C]">1 Кор. 7, 5</p>
            </div>

            <Paragraph>
              Божански апостол говори отворено да супружници по договору треба да
              се уздржавају од телесног спајања ради пребивања у посту и молитви
              (в. 1 Кор. 7, 5), односно да треба да се уздржавају, као што смо
              рекли, и за време поста, и у време док се моле и припремају за
              причешћивање Божанским Тајнама, као суботом и недељом, по 13.
              правилу Тимотеја Александријског и, уопште, у току свих празника
              кад се узноси духовна жртва Богу.
            </Paragraph>

            <Citat autor="Блаженопочивши владика Стефан Жички">
              „Супружници треба да се строго придржавају обичаја и заповести
              Цркве у међусобним односима, чувајући себе у чистоти о празницима,
              недељама, посним данима (средом и петком) имајући у виду речи
              преподобног Серафима и старца Амвросија да ће уколико буду кршили
              те заповести Цркве, постати подложни болестима, а нарочито жене и
              деца...“
            </Citat>

            <Paragraph>
              Ево какве је преподобни Серафим Саровски савете давао младићу који је
              ступао у брак:
            </Paragraph>
            <Citat autor="Преподобни Серафим Саровски">
              „...и још чувајте чистоту, чувајте се <strong>средом и петком</strong>,
              и <strong>празничним и недељним данима</strong>. За нечување
              чистоте, за нечување средом и петком, супружницима се деца рађају
              мртва, а за нечување празником и недељним данима жене умиру на
              порођају.“
            </Citat>

            <Paragraph>Преподобни Лав Оптински додаје:</Paragraph>
            <Citat autor="Преподобни Лав Оптински">
              „Ако будете чували своју савест чистом уочи празника, средом и
              петком, ако се будете уздржавали у посту, онда ће вас Господ Бог,
              богати у добру и милостиви, благословити таквом децом која ће вас
              утешити својим добрим и моралним животом и биће вам руководитељи ка
              будућем животу, што вам желим да добијете.“
            </Citat>
          </div>
        </section>

        <section className="pb-16" id="veliki-post">
          <SectionHeading number="III">
            О уздржавању од брачних односа у данима Великог поста и пре
            причешћивања Светим Тајнама
          </SectionHeading>
          <p className="-mt-4 mb-8 text-[10px] tracking-wider text-[#6B5C4C] uppercase">
            По канонима Православне цркве
          </p>

          <div className="space-y-6">
            <Paragraph>
              На потребу за уздржавањем од брачних односа у данима Великог поста
              указује 40. члан „Номоканона“ уз Велики требник:
            </Paragraph>
            <Citat izvor="Номоканон уз Велики требник, члан 40">
              „Мирјани треба да се уздржавају од жена у току целог Великог поста.
              Ако пак неко падне са својом женом за време светог поста не треба да
              се причести чак ни за Васкрс, пошто је обешчастио цео пост. Јер
              мирјани треба да се уздржавају од својих законитих жена, као што је
              речено, у току целог поста.“
            </Citat>
            <Paragraph>
              Дакле, када кажемо пост не мисли се само на узимање посне хране,
              већ на пост свих чула, уклањање од рђавих дела, прљавих мисли и како
              каже Свети Јован Златоусти:
            </Paragraph>
          </div>

          <div className="mt-10 bg-[#2C0808] p-8 text-center md:p-10">
            <div className="mb-6 flex items-center justify-center gap-3">
              <div className="h-px w-10 bg-[#C9A84C]/60" />
              <RussianOrthodoxCross size={20} />
              <div className="h-px w-10 bg-[#C9A84C]/60" />
            </div>
            <p className="mx-auto max-w-3xl font-serif text-xl leading-9 text-[#F5EDD8] italic md:text-2xl md:leading-10">
              „Нека посте не само уста твоја, но очи и уши, ноге и руке и сви
              удови нашег тела.“
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
