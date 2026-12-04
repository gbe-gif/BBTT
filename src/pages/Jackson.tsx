import { useTranslation } from '../language';
import { galleryNumbers } from '../gallery';
import { motion } from 'motion/react';

export default function Jackson() {
  const t = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pb-24"
    >
      <div className="w-full relative bg-stone-800 overflow-hidden flex justify-center">
        <img src={`${import.meta.env.BASE_URL}images/pp2.webp`} alt={t("강잭슨", "Jackson Kang", "カン・ジャクソン")} className="w-full h-auto object-contain opacity-80" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
        <div className="absolute bottom-4 left-6">
          <h1 className="text-4xl font-black text-emerald-500 tracking-tight">{t("강잭슨", "Jackson Kang", "カン・ジャクソン")}</h1>
          <p className="text-stone-300 font-medium mt-1">{t("흑표범 수인 / 31세", "Black panther / Age 31", "クロヒョウの獣人／31歳")}</p>
        </div>
      </div>
      
      <div className="p-6 space-y-8 text-stone-300">
        <section>
          <h2 className="text-xl font-bold text-emerald-500 mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-emerald-500 rounded-full"></span>
            {t("기본 정보", "Profile", "プロフィール")}
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("흑표범 수인으로 올해 31살의 남성임.", "Jackson is a 31-year-old black panther beastman.", "31歳のクロヒョウの獣人。")}</li>
            <li>{t("위험천만한 액션을 소화하는 유명 스턴트맨임.", "He's a well-known stunt performer who takes on some seriously hair-raising action scenes.", "危険なアクションもこなす、名の知れたスタントマン。")}</li>
            <li>{t("경호학과를 중퇴했으며 바이크와 실내 클라이밍을 즐김.", "He dropped out of a security studies program. These days he's into motorcycles and indoor climbing.", "大学の警護学科を中退。趣味はバイクとインドアクライミング。")}</li>
            <li>{t("두카티 파니갈레를 애마로 아낌.", "His pride and joy is a Ducati Panigale.", "ドゥカティ・パニガーレをこよなく愛している。")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-emerald-500 mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-emerald-500 rounded-full"></span>
            {t("외형 특징", "Appearance", "外見の特徴")}
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("키 193cm에 3대 운동 700kg을 가뿐히 드는 탄탄한 체격임.", "He's 193 cm tall and built solid. He can total 700 kg across the squat, bench press, and deadlift without breaking a sweat.", "身長193cmの引き締まった体格。ビッグスリーは合計700kgを軽々と挙げる。")}</li>
            <li>{t("깔끔하게 올린 언더컷에 수염이 없으며 차갑고 날카로운 고양이상 미남임.", "A slicked-back undercut and a clean shave bring out his sharp, feline good looks.", "刈り上げた髪をきっちり上げた、ひげのない猫顔の美形。目つきは鋭く、涼しげ。")}</li>
            <li>{t("흑표범 특유의 귀와 꼬리를 지녔음.", "He has the ears and tail of a black panther.", "クロヒョウ特有の耳としっぽを持つ。")}</li>
            <li>{t("말단 부위는 서늘하지만 심장 부근은 뜨거운 독특한 체온을 가짐.", "His hands and feet run cool, but his chest is especially warm.", "手足の先はひんやりしているのに、胸元は熱いという独特の体温。")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-emerald-500 mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-emerald-500 rounded-full"></span>
            {t("성격 및 행동 양식", "Personality and Habits", "性格と行動")}
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("'안 되는 게 있다면 내 힘이 부족한 건 아닌지 생각해보자'가 좌우명임.", "His motto is “If it won't budge, maybe I'm just not strong enough yet.”", "座右の銘は「できないことがあるなら、まず自分の力が足りないんじゃないかと考えろ」。")}</li>
            <li>{t("말보다 행동이 앞서고 기계든 뭐든 작동이 안 되면 일단 때려 부수고 봄.", "He acts before he speaks. If a machine quits on him, his first instinct is to give it a good whack.", "口より先に手が出る。機械だろうが何だろうが、動かないとひとまずぶん殴る。")}</li>
            <li>{t("형의 복잡한 작전을 귀등으로 흘려듣고 일단 몸부터 날리고 보는 행동 대장임.", "Halfway through one of Hugo's elaborate plans, Jackson's already launched himself into action.", "兄の小難しい作戦は聞き流し、とにかく真っ先に飛び込んでいく切り込み隊長。")}</li>
            <li>{t("당신을 꼬맹이라 부르며 투박하지만 직진하는 쾌활한 성격임.", "He calls you “kiddo.” He's a little rough around the edges, quick to laugh, and always says what he means.", "あなたのことは「ちび」と呼ぶ。少々がさつだが、裏表がなくてよく笑う。")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-emerald-500 mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-emerald-500 rounded-full"></span>
            {t("본능활성기와 연애 성향", "Instinct Surges and Romance", "本能活性期と恋愛傾向")}
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("매월 23일은 잭슨의 본능활성기. 뒷산에서 파쿠르를 하며 예민해진 감각을 움직임에 집중함.", "Jackson's instinct surge falls on the 23rd. He heads into the hills for a parkour run, putting those sharpened senses to work.", "本能活性期は毎月23日。裏山でパルクールに打ち込み、研ぎ澄まされた感覚を動きに集中させる。")}</li>
            <li>{t("블랙페퍼, 패츌리, 가죽 냄새가 섞인 짙고 와일드한 체향을 풍김.", "His scent is bold and earthy, with black pepper, patchouli, and leather.", "ブラックペッパー、パチョリ、レザーが混ざり合う、濃く野性的な体香。")}</li>
            <li>{t("익숙한 향이 나면 뒤도 돌아보기 전에 연인이 온 줄 알아챔. 반갑다는 말을 기다릴 새도 없이 먼저 옆에 붙어 이마를 톡 맞대거나 볼을 비빔. 그렇게 한참 기대 있다 보면 목에서 낮은 가르랑 소리가 남.", "He catches his partner's familiar scent before he even turns around. Before either of them can say hello, he's leaning in for a gentle forehead bump or brushing his cheek against theirs. Give him a minute to settle in and you'll hear a low purr.", "振り向く前から、なじみのある匂いで恋人が来たとわかる。あいさつを待ちきれず、ぴたりと寄り添って額をこつんと合わせたり、頬をすり寄せたり。そのまましばらく甘えていると、喉の奥で低くごろごろと音が鳴りだす。")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-emerald-500 mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-emerald-500 rounded-full"></span>
            {t("수록 일러스트", "Illustrations", "収録イラスト")}
          </h2>
          <div className="flex flex-col gap-4">
            {galleryNumbers.map((num) => (
              <div key={num} className="w-full bg-stone-800 rounded-xl overflow-hidden flex justify-center">
                <img 
                  src={`${import.meta.env.BASE_URL}images/B_${num}.webp`} 
                  alt={`${t("강잭슨 일러스트", "Jackson Kang illustration", "カン・ジャクソンのイラスト")} ${num}`} 
                  className="w-full h-auto object-contain" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
