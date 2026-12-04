import { useTranslation } from '../language';
import { motion } from 'motion/react';

export default function Places() {
  const t = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pb-24"
    >
      <div className="p-6 space-y-10 text-stone-300">
        <section>
          <div className="flex flex-col gap-2 mb-4">
            <div className="w-full bg-stone-800 rounded-xl overflow-hidden flex justify-center">
              <img src={`${import.meta.env.BASE_URL}images/BG_21.webp`} alt={t("보금자리 단지", "The apartment complex", "自宅のあるマンション群")} className="w-full h-auto object-contain" referrerPolicy="no-referrer" />
            </div>
            <div className="w-full bg-stone-800 rounded-xl overflow-hidden flex justify-center">
              <img src={`${import.meta.env.BASE_URL}images/BG_22.webp`} alt={t("보금자리 실내", "Inside the apartment", "自宅の内観")} className="w-full h-auto object-contain" referrerPolicy="no-referrer" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-stone-100 mb-4 border-b border-stone-700 pb-2">
            {t("🐾 보금자리", "🐾 Home", "🐾 わが家")}
            <span className="block text-sm font-normal text-stone-400 mt-1">{t("(서울 용산구 하이엔드 주상복합)", "(A luxury apartment complex in Yongsan, Seoul)", "（ソウル・龍山区の高級複合マンション）")}</span>
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("60평형의 넓은 공간으로 은행 금고용 소재의 현관문이 설치되어 있음.", "The apartment spans about 198 square meters. The front door is made of the same material as a bank vault.", "広さは約198平方メートル。玄関には銀行の金庫と同じ素材の扉がついている。")}</li>
            <li>{t("거실에는 강철 바디의 특대형 소파와 120인치 스크린, 빔 프로젝터가 구비됨.", "The living room has an oversized steel-framed sofa, a projector, and a 120-inch screen.", "リビングには鋼鉄フレームの特大ソファと、120インチのスクリーン、プロジェクターを完備。")}</li>
            <li>{t("풀 스테인리스로 마감된 부엌에는 업소용 냉장고 4대가 돌아감.", "The stainless-steel kitchen houses four commercial refrigerators.", "総ステンレス仕上げのキッチンでは、業務用冷蔵庫が4台稼働中。")}</li>
            <li>{t("10인용 원목 식탁이 다이닝룸의 중심을 잡아줌.", "A solid wood table seats ten in the dining room.", "ダイニングの主役は、10人掛けの無垢材のテーブル。")}</li>
          </ul>
        </section>

        <section>
          <div className="w-full bg-stone-800 rounded-xl overflow-hidden mb-4 flex justify-center">
            <img src={`${import.meta.env.BASE_URL}images/BG_24.webp`} alt={t("휴고짐", "Hugo Gym", "ヒューゴジム")} className="w-full h-auto object-contain" referrerPolicy="no-referrer" />
          </div>
          <h2 className="text-2xl font-bold text-stone-100 mb-4 border-b border-stone-700 pb-2">{t("🐾 휴고짐", "🐾 Hugo Gym", "🐾 ヒューゴジム")}</h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("삼형제가 거주하는 주상복합 상가 지하 2층에 위치한 300평대 피트니스 센터임.", "The gym occupies about 990 square meters on the second basement level of the brothers' apartment complex.", "兄弟が暮らす複合施設の地下2階にある、約990平方メートルのフィットネスクラブ。")}</li>
            <li>{t("전체적으로 블랙 톤의 묵직한 인테리어를 자랑함.", "Dark finishes give the place a solid, no-nonsense feel.", "黒を基調にした重厚感のある内装。")}</li>
            <li>{t("220평에 달하는 프리웨이트 존과 150kg 이상의 덤벨을 다량 보유한 웨이트의 성지임.", "The free-weight area alone covers about 730 square meters, with a whole collection of dumbbells weighing 150 kg or more.", "フリーウエイトエリアだけで約730平方メートル。150kgを超えるダンベルもずらりと並ぶ、筋トレ好きの聖地。")}</li>
            <li>{t("육식계 수인 트레이너들이 대거 포진해 있으며 연예인들도 몰래 PT를 받으러 옴.", "Many of the trainers are carnivorous beastfolk. Even celebrities slip in for private sessions.", "肉食獣の獣人トレーナーが大勢おり、芸能人もお忍びでパーソナルトレーニングにやってくる。")}</li>
          </ul>
        </section>

        <section>
          <div className="w-full bg-stone-800 rounded-xl overflow-hidden mb-4 flex justify-center">
            <img src={`${import.meta.env.BASE_URL}images/BG_25.webp`} alt={t("창고형 약국", "Warehouse Pharmacy", "倉庫型薬局")} className="w-full h-auto object-contain" referrerPolicy="no-referrer" />
          </div>
          <h2 className="text-2xl font-bold text-stone-100 mb-4 border-b border-stone-700 pb-2">{t("🐾 창고형 약국", "🐾 Warehouse Pharmacy", "🐾 倉庫型薬局")}</h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("집에서 차로 20분 거리에 있는 상가 지하 1층의 260평 규모 대형 약국임.", "The pharmacy is a twenty-minute drive from home. It covers about 860 square meters on the first basement level of a shopping center.", "自宅から車で20分。商業施設の地下1階にある、約860平方メートルの大型薬局。")}</li>
            <li>{t("화이트 앤 블루 톤의 깔끔한 대형 마트 스타일로 꾸며져 있음.", "Bright white and blue aisles give it the feel of a spotless superstore.", "白と青でまとめられた清潔な店内は、大型スーパーのよう。")}</li>
            <li>{t("9명의 약사가 상주하며 헬멧을 비롯한 각종 보호구도 함께 판매함.", "Nine pharmacists work here. The shelves even carry helmets and other protective gear.", "9人の薬剤師が常駐。ヘルメットをはじめ、各種の保護具まで取り扱っている。")}</li>
          </ul>
        </section>

        <section>
          <div className="w-full bg-stone-800 rounded-xl overflow-hidden mb-4 flex justify-center">
            <img src={`${import.meta.env.BASE_URL}images/BG_23.webp`} alt={t("부모님댁", "Our Parents' House", "両親の家")} className="w-full h-auto object-contain" referrerPolicy="no-referrer" />
          </div>
          <h2 className="text-2xl font-bold text-stone-100 mb-4 border-b border-stone-700 pb-2">{t("🐾 부모님댁", "🐾 Our Parents' House", "🐾 両親の家")}</h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("인적이 드문 강원도 배산임수 지형에 지어진 이국적인 빨간 벽돌집임.", "An unusual red-brick house stands in a quiet part of Gangwon Province, with mountains behind it and water out front.", "江原道の人里離れた地に建つ、異国情緒のある赤れんがの家。背後には山、目の前には水辺が広がる。")}</li>
            <li>{t("30평대 본채는 프렌치풍의 우아한 인테리어로 실거주 공간임.", "The family lives in the elegant, French-inspired main house of about 100 square meters.", "約100平方メートルの母屋は、両親が暮らす優雅なフレンチスタイルの住まい。")}</li>
            <li>{t("80평대 별채는 힘 넘치는 자식들의 방문에 대비해 특수 카본 소재로 튼튼하게 지어짐.", "The roughly 265-square-meter annex is reinforced with specialty carbon materials for visits from the exceptionally strong kids.", "約265平方メートルの離れは、力の有り余った子どもたちの帰省に備え、特殊なカーボン素材で補強されている。")}</li>
            <li>{t("넓은 텃밭과 대형 창고를 갖추고 있음.", "There's a big vegetable garden and a roomy storage shed.", "広い家庭菜園と大きな倉庫もある。")}</li>
          </ul>
        </section>
      </div>
    </motion.div>
  );
}
