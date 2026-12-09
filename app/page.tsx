import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import DonationActions from "@/components/DonationActions";
import HistoryImageGroup from "@/components/HistoryImageGroup";

export const metadata = {
  title: "Manastir Kuveždin | Raspored bogosluženja, istorijat, galerija",
  description:
    "Saznajte kada su službe u manastiru Kuveždin, upoznajte njegovu istoriju, pogledajte fotografije i informišite se kako možete podržati obnovu.",
  alternates: {
    canonical: "/",
  },
};

const visitInfo = [
  {
    title: "Групне посете",
    accent: "border-t-[#C9A84C]",
    rows: [
      { label: "Манастир је отворен", value: "6:00-20:00", big: true, note: "За све посетиоце" },
      {
        label: "Најава",
        value: "Обавезна за групе",
        note: "Организоване посете аутобусом или минибусом морају бити унапред најављене и добити благослов.",
      },
    ],
  },
  {
    title: "Коначење",
    accent: "border-t-[#6B1A1A]",
    rows: [
      { label: "Ко може коначити", value: "Само мушке особе" },
      { label: "Услов", value: "Непушачи", note: "Уз усмени благослов" },
      { label: "Долазак", value: "До 19:30", big: true, note: "Најкасније до краја вечерње службе" },
    ],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <Hero />

      <main className="container mx-auto max-w-[800px] px-6 py-16">

        {/* Увод */}
        <p className="font-serif text-xl leading-relaxed text-[#6B1A1A] md:text-2xl md:leading-relaxed">
          Драга браћо и сестре, на овој страници налазе се информације о
          распореду богослужења и упутство онима који желе да присуствују
          молитвама у нашој светој обитељи.
        </p>

        <HistoryImageGroup
          images={[
            {
              src: "/pocetna/manastir-kuvezdin-pogled.webp",
              alt: "Поглед на манастир Кувеждин у пролеће: храм Светог Саве са високим звоником, окружен конацима, на падини Фрушке горе",
              caption: "Манастир Кувеждин",
              aspectClassName: "aspect-[4/3]",
            },
          ]}
          className="mt-12 grid"
        />

        {/* I. Дневни распоред богослужења */}
        <section className="mt-16 pb-16 border-b border-[#6B1A1A]/15" id="raspored">
          <div className="flex items-baseline gap-4 mb-8">
            <span className="text-5xl text-[#C9A84C]/50 font-serif leading-none">I</span>
            <h2 className="text-4xl text-[#6B1A1A] font-serif">Дневни распоред богослужења</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-[#FBF7EE] border border-[#6B1A1A]/10 border-t-4 border-t-[#6B1A1A] p-6">
              <p className="text-[11px] text-[#6B5C4C] tracking-wider uppercase mb-4">Радним данима</p>
              <div className="space-y-3">
                <div className="flex justify-between items-baseline pb-3 border-b border-[#6B1A1A]/10">
                  <span className="text-lg md:text-xl text-[#6B1A1A]">Света Литургија</span>
                  <span className="text-2xl text-[#6B1A1A] font-serif">6:00</span>
                </div>
                <div className="flex justify-between items-baseline pb-3 border-b border-[#6B1A1A]/10">
                  <span className="text-lg md:text-xl text-[#6B1A1A]">Јелеосвећење - Молитва за здравље</span>
                  <span className="text-2xl text-[#6B1A1A] font-serif">9:30</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-lg md:text-xl text-[#6B1A1A]">Вечерња служба</span>
                  <span className="text-2xl text-[#6B1A1A] font-serif">16:45</span>
                </div>
              </div>
            </div>
            <div className="bg-[#FBF7EE] border border-[#C9A84C]/30 border-t-4 border-t-[#C9A84C] p-6">
              <p className="text-[11px] text-[#6B5C4C] tracking-wider uppercase mb-4">Недељом и празницима (црвено слово)</p>
              <div className="space-y-3">
                <div className="flex justify-between items-baseline pb-3 border-b border-[#6B1A1A]/10">
                  <span className="text-lg md:text-xl text-[#6B1A1A]">Света Литургија</span>
                  <span className="text-2xl text-[#6B1A1A] font-serif">9:00</span>
                </div>
                <div className="flex justify-between items-baseline pb-3 border-b border-[#6B1A1A]/10">
                  <span className="text-lg md:text-xl text-[#6B1A1A]">Јелеосвећења нема</span>
                  <span className="text-2xl text-[#6B1A1A] font-serif">-</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-lg md:text-xl text-[#6B1A1A]">Вечерња служба</span>
                  <span className="text-2xl text-[#6B1A1A] font-serif">16:45</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* II. Света Литургија */}
        <section className="pb-16 border-b border-[#6B1A1A]/15" id="liturgija">
          <div className="flex items-baseline gap-4 mb-8 mt-12">
            <span className="text-5xl text-[#C9A84C]/50 font-serif leading-none">II</span>
            <h2 className="text-4xl text-[#6B1A1A] font-serif">Света Литургија</h2>
          </div>
          <div className="mb-6">
            <h3 className="text-xl text-[#6B1A1A] font-serif mb-3">Ко може да присуствује Литургији?</h3>
            <p className="text-lg md:text-xl text-[#6B1A1A] leading-relaxed">
              Православно крштени верници, уредно обучени: жене у сукњама (не изнад колена) са марамом, мушкарци у дугим панталонама, пожељно сви у дугим рукавима.
            </p>
          </div>
          <hr className="border-t border-[#C9A84C]/30 my-6" />
          <div className="mb-6">
            <h3 className="text-xl text-[#6B1A1A] font-serif mb-3">Молитва за живе и упокојене</h3>
            <p className="text-lg md:text-xl text-[#6B1A1A] leading-relaxed mb-3">Читко ћириличним писмом уписујемо на листић имена својих сродника:</p>
            <ul className="space-y-3">
              <li className="pl-6 relative text-lg md:text-xl text-[#6B1A1A] leading-relaxed border-b border-[#6B1A1A]/8 pb-3">
                <span className="absolute left-0 top-2 text-[7px] text-[#C9A84C]">✦</span>
                <strong className="text-[#6B1A1A]">Живих</strong> - православно крштених сродника. Папирић треба да овери потписом неко од манастирске браће. Помињање траје минимум 40 дана на проскомидији.
              </li>
              <li className="pl-6 relative text-lg md:text-xl text-[#6B1A1A] leading-relaxed pb-3">
                <span className="absolute left-0 top-2 text-[7px] text-[#C9A84C]">✦</span>
                <strong className="text-[#6B1A1A]">Упокојених</strong> - уколико су имали православно опело. Не примамо на молитву имена особа које нису биле православно крштене, самоубица, нити особа кремираних по сопственој вољи. Помињање траје минимум 40 дана на проскомидији и парастосу.
              </li>
            </ul>
            <div className="mt-4 p-3 bg-[#6B1A1A]/5 border-l-4 border-[#6B1A1A] text-sm text-[#6B1A1A]">
              Ценовник не постоји - можете оставити добровољни прилог.
            </div>
          </div>
        </section>

        {/* III. Света Тајна Јелеосвећења */}
        <section className="pb-16 border-b border-[#6B1A1A]/15" id="jeleoskvecenje">
          <div className="flex items-baseline gap-4 mb-8 mt-12">
            <span className="text-5xl text-[#C9A84C]/50 font-serif leading-none">III</span>
            <h2 className="text-4xl text-[#6B1A1A] font-serif">Света Тајна Јелеосвећења</h2>
          </div>
          <p className="text-[11px] text-[#6B5C4C] tracking-wider uppercase mb-6">Манастирска правила за присуствовање на молитви за здравље</p>
          <div className="mb-6">
            <h3 className="text-xl text-[#6B1A1A] font-serif mb-3">Ко може да присуствује?</h3>
            <p className="text-lg md:text-xl text-[#6B1A1A] leading-relaxed mb-3">
              Православно крштене особе <span className="text-[#6B1A1A] font-semibold">са крстом око врата</span>, које посте <span className="text-[#6B1A1A] font-semibold">сва четири поста</span> у току године: Васкршњи, Петровски, Великогоспојински и Божићни пост, као и <span className="text-[#6B1A1A] font-semibold">среду и петак</span> у свим недељама у току године (изузетак су тзв. трапаве седмице).
            </p>
            <p className="text-lg md:text-xl text-[#6B1A1A] leading-relaxed">
              Они који не посте могу присуствовати, али ће бити помазивани тек после периода од 40 дана у ком су постили у складу са календаром СПЦ.
            </p>
          </div>
          <hr className="border-t border-[#C9A84C]/30 my-6" />
          <div className="mb-6">
            <h3 className="text-xl text-[#6B1A1A] font-serif mb-3">Посебни случајеви</h3>
            <ul className="space-y-3">
              <li className="pl-6 relative text-lg md:text-xl text-[#6B1A1A] leading-relaxed border-b border-[#6B1A1A]/8 pb-3">
                <span className="absolute left-0 top-2 text-[7px] text-[#C9A84C]">✦</span>
                <strong className="text-[#6B1A1A]">Пушаче</strong> - не помазујемо на светој тајни јелеосвећења, већ после 10 дана од момента потпуног остављања дувана, уз услов поста у складу са календаром СПЦ.
              </li>
              <li className="pl-6 relative text-lg md:text-xl text-[#6B1A1A] leading-relaxed border-b border-[#6B1A1A]/8 pb-3">
                <span className="absolute left-0 top-2 text-[7px] text-[#C9A84C]">✦</span>
                <strong className="text-[#6B1A1A]">Деца до 10 година</strong> - која су болесна или имају сметње у развоју могу присуствовати уколико родитељи посте у складу са календаром СПЦ.
              </li>
              <li className="pl-6 relative text-lg md:text-xl text-[#6B1A1A] leading-relaxed border-b border-[#6B1A1A]/8 pb-3">
                <span className="absolute left-0 top-2 text-[7px] text-[#C9A84C]">✦</span>
                <strong className="text-[#6B1A1A]">Одрасле особе са озбиљним психичким проблемима, нарко-зависне особе, алкохоличари</strong> - могу долазити на молитву за здравље уколико посте по правилима СПЦ, узимају медицинску терапију и уз обавезну пратњу сродника, али не могу ноћивати у манастиру.
              </li>
              <li className="pl-6 relative text-lg md:text-xl text-[#6B1A1A] leading-relaxed pb-3">
                <span className="absolute left-0 top-2 text-[7px] text-[#C9A84C]">✦</span>
                <strong className="text-[#6B1A1A]">Женске особе</strong> које на себи имају пудер, шминку или лаковане нокте - не примамо на молитву и не помазујемо.
              </li>
            </ul>
          </div>
          <hr className="border-t border-[#C9A84C]/30 my-6" />
          <div className="mb-6">
            <h3 className="text-xl text-[#6B1A1A] font-serif mb-3">Напомена</h3>
            <p className="text-lg md:text-xl text-[#6B1A1A] leading-relaxed">
              Уколико желите да у манастиру Кувеждин добијате духовну помоћ, поред наведеног поретка поста треба да читате јутарње и вечерње молитве из молитвеника и Псалтир. Супружници треба да ступе у православни брак уколико нису црквено венчани. Духовник манастира исповеда православне вернике по завршетку Свете тајне јелеосвећења.
            </p>
          </div>
          <div className="bg-[#F2EDE3] border border-[#C9A84C]/30 p-6">
            <p className="text-[11px] text-[#6B1A1A] tracking-wider uppercase mb-3">Распоред служења Јелеосвећења у току године</p>
            <p className="text-lg md:text-xl text-[#6B1A1A] leading-relaxed mb-3">Света тајна јелеосвећења служи се радним данима у току целе године, осим:</p>
            <ul className="space-y-2">
              <li className="pl-6 relative text-lg md:text-xl text-[#6B1A1A] leading-relaxed border-b border-[#6B1A1A]/8 pb-2">
                <span className="absolute left-0 top-2 text-[7px] text-[#C9A84C]">✦</span>
                У периоду од Божића до Светог Јована
              </li>
              <li className="pl-6 relative text-lg md:text-xl text-[#6B1A1A] leading-relaxed border-b border-[#6B1A1A]/8 pb-2">
                <span className="absolute left-0 top-2 text-[7px] text-[#C9A84C]">✦</span>
                У првој седмици Великог поста
              </li>
              <li className="pl-6 relative text-lg md:text-xl text-[#6B1A1A] leading-relaxed">
                <span className="absolute left-0 top-2 text-[7px] text-[#C9A84C]">✦</span>
                У периоду од Великог четвртка до понедељка после Томине недеље
              </li>
            </ul>
          </div>
        </section>

        {/* IV. Групне посете и коначење */}
        <section className="pb-16 border-b border-[#6B1A1A]/15" id="posete">
          <div className="flex items-baseline gap-4 mb-8 mt-12">
            <span className="text-5xl text-[#C9A84C]/50 font-serif leading-none">IV</span>
            <h2 className="text-4xl text-[#6B1A1A] font-serif">Групне посете и коначење</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {visitInfo.map((card) => (
              <div
                key={card.title}
                className={`border border-[#6B1A1A]/10 border-t-4 bg-[#FBF7EE] p-6 ${card.accent}`}
              >
                <h3 className="mb-5 font-serif text-xl text-[#6B1A1A]">{card.title}</h3>
                <dl className="divide-y divide-[#6B1A1A]/10">
                  {card.rows.map((row) => (
                    <div key={row.label} className="py-4 first:pt-0 last:pb-0">
                      <dt className="text-[11px] tracking-wider text-[#6B5C4C] uppercase">{row.label}</dt>
                      <dd className={`mt-1 font-serif text-[#6B1A1A] ${row.big ? "text-3xl" : "text-xl"}`}>
                        {row.value}
                      </dd>
                      {row.note && <dd className="mt-1 text-sm leading-relaxed text-[#6B5C4C]">{row.note}</dd>}
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <HistoryImageGroup
            images={[
              {
                src: "/pocetna/manastirski-konak.webp",
                alt: "Манастирски конак са улазним сводом и бели камени крст са иконом у дворишту манастира Кувеждин",
                caption: "Манастирски конак",
                aspectClassName: "aspect-[4/3]",
              },
            ]}
            className="mt-8 grid"
          />
        </section>

        {/* V. Добровољни прилози */}
        <section className="pb-16 border-b border-[#6B1A1A]/15" id="zaduzbinastvo">
          <div className="flex items-baseline gap-4 mb-8 mt-12">
            <span className="text-5xl text-[#C9A84C]/50 font-serif leading-none">V</span>
            <h2 className="text-4xl text-[#6B1A1A] font-serif">Добровољни прилози</h2>
          </div>
          <div className="grid gap-8 border border-[#6B1A1A]/15 bg-[#E8DCC8] p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div className="max-w-2xl">
              <p className="text-lg md:text-xl text-[#6B1A1A] mb-3">Ваше добровољне прилоге можете уплатити на следећи рачун:</p>
              <p className="text-2xl text-[#6B1A1A] font-semibold tracking-wide mb-2">205-507773-57</p>
              <p className="text-sm text-[#6B5C4C]">НЛБ Комерцијална банка</p>
            </div>
            <div className="lg:justify-self-end">
              <DonationActions accountNumber="205-507773-57" />
            </div>
          </div>
        </section>

        {/* VI. Како доћи */}
        <section className="mt-16 pb-16" id="mapa">
          <div className="flex items-baseline gap-4 mb-8">
            <span className="text-5xl text-[#C9A84C]/50 font-serif leading-none">VII</span>
            <h2 className="text-4xl text-[#6B1A1A] font-serif">Како доћи до манастира</h2>
          </div>
          <div className="bg-[#FBF7EE] border border-[#6B1A1A]/10 p-4 md:p-6">
            <div className="aspect-[16/9] w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2814.962073961971!2d19.508446526609937!3d45.127104305866624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475b9fa9114988d3%3A0x238344dbb02868b1!2sManastir%20Kuve%C5%BEdin!5e0!3m2!1sen!2srs!4v1774789871541!5m2!1sen!2srs"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Манастир Кувеждин на мапи"
              ></iframe>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <ScrollToTop />
    </div>
  );
}
