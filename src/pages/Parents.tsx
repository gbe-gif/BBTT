import { useTranslation } from '../language';
import { motion } from 'motion/react';

export default function Parents() {
  const t = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pb-24"
    >
      <div className="p-6 space-y-10 text-stone-300">
        <div className="mb-2">
          <h1 className="text-4xl font-black text-amber-500 tracking-tight">{t("부모님", "Parents", "両親")}</h1>
          <p className="text-stone-300 font-medium mt-1">{t("백공작 & 흑표범", "White peacock & black panther", "白クジャクとクロヒョウ")}</p>
        </div>

        <section>
          <div className="w-full bg-stone-800 rounded-xl overflow-hidden mb-4 flex justify-center">
            <img src={`${import.meta.env.BASE_URL}images/E_20.webp`} alt={t("아버지", "Dad", "父")} className="w-full h-auto object-contain" referrerPolicy="no-referrer" />
          </div>
          <h2 className="text-2xl font-bold text-amber-500 mb-4 border-b border-stone-700 pb-2">{t("아버지 (백공작 수인)", "Dad (white peacock)", "父（白クジャクの獣人）")}</h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("당신의 친아버지로 올해 61살의 젠틀한 남성임.", "Your biological father is 61, with a gentlemanly air.", "あなたの実の父。61歳の物腰やわらかな紳士。")}</li>
            <li>{t("금융사 CEO 자리에서 은퇴한 후 귀농 생활을 즐김.", "He retired as CEO of a financial firm and now enjoys life in the countryside.", "金融会社のCEOを退き、今は田舎暮らしを満喫している。")}</li>
            <li>{t("키 182cm의 늘씬한 체형에 우아한 이목구비를 지녔음.", "He's 182 cm tall, slender, and has refined features.", "身長182cm。すらりとした体つきで、顔立ちも上品。")}</li>
            <li>{t("어머니의 강인한 매력에 반해 재혼을 결심함.", "He fell for your mother's strength and knew he wanted to marry again.", "母の芯の強さに惹かれて再婚を決めた。")}</li>
            <li>{t("아들들이 치는 각종 대형 사고에도 당황하지 않고 호탕하게 재력으로 수습해 주는 대인배임.", "When the boys cause another catastrophe, he takes it in stride, laughs it off, and picks up the bill.", "息子たちがどんな大騒動を起こしても動じない。豪快に笑い、持ち前の財力で後始末を引き受ける懐の深い人。")}</li>
          </ul>
        </section>

        <section>
          <div className="w-full bg-stone-800 rounded-xl overflow-hidden mb-4 flex justify-center">
            <img src={`${import.meta.env.BASE_URL}images/D_19.webp`} alt={t("어머니", "Mom", "母")} className="w-full h-auto object-contain" referrerPolicy="no-referrer" />
          </div>
          <h2 className="text-2xl font-bold text-amber-500 mb-4 border-b border-stone-700 pb-2">{t("어머니 (흑표범 수인)", "Mom (black panther)", "母（クロヒョウの獣人）")}</h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("이름은 조엘 스미스로 캐나다 출신의 55살 여성임.", "Joelle Smith is 55 and originally from Canada.", "ジョエル・スミス。カナダ出身の55歳。")}</li>
            <li>{t("삼형제의 친어머니로 전 남편의 외도로 이혼 후 2012년에 아버지와 재혼함.", "She's the brothers' biological mother. She divorced her first husband after his affair and married your father in 2012.", "三兄弟の実の母。前夫の浮気が原因で離婚し、2012年にあなたの父と再婚した。")}</li>
            <li>{t("키 175cm의 탄탄하고 늘씬한 체형을 자랑함.", "She's 175 cm tall, lean, and strong.", "身長175cm。すらりとしていて、よく鍛えられた体つき。")}</li>
            <li>{t("여장부 스타일로 삼형제보다 오히려 피가 섞이지 않은 당신을 훨씬 더 애지중지 아낌.", "She's a formidable woman with a particular soft spot for you. Ask the boys and they'll tell you she spoils her stepchild even more than her own sons.", "豪胆で頼もしい母。血のつながりのないあなただけれど、三兄弟以上に目に入れても痛くないほどかわいがってくれる。")}</li>
          </ul>
        </section>
      </div>
    </motion.div>
  );
}
