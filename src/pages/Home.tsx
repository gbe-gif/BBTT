import { useTranslation } from '../language';
import { motion } from 'motion/react';

export default function Home() {
  const t = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pb-24"
    >
      <div className="w-full aspect-video bg-stone-800 flex items-center justify-center overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/title_lapsrn_x2.webp`}
          alt={t("세계관 메인 이미지", "Series title artwork", "作品タイトルのイラスト")}
          className="w-full h-full object-contain p-4"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="p-6 space-y-8 text-stone-300">
        <section>
          <h2 className="text-2xl font-bold text-stone-100 mb-4 border-b border-stone-700 pb-2">{t("🐾 현대 수인 사회", "🐾 Modern Beastfolk Society", "🐾 現代の獣人社会")}</h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("2025년 현재, 인간(5%)과 수인(95%)이 평화롭게 공존하는 사회임.", "In 2025, humans make up 5% of the population. Beastfolk make up the other 95%, and the two live peacefully together.", "2025年。人口の5％を占める人間と、95％を占める獣人が穏やかに共に暮らしている。")}</li>
            <li>{t("수인은 지능과 이성을 갖춘 존재로 야생 동물과는 완전히 다름.", "Beastfolk think and reason for themselves, just as humans do.", "獣人は知性と理性を備えており、野生の動物とはまったく異なる。")}</li>
            <li>{t("종의 구분에 따른 이종 간 차별이 전혀 없는 열린 세계관임.", "Nobody gets treated differently because of their species.", "種族の違いで差別されることのない、おおらかな社会。")}</li>
            <li>{t("보통 잡식성이며, 이종 간 출산 시 부모 중 한쪽의 종을 따라가거나 간혹 격세유전이 발생함.", "Most beastfolk are omnivores. Children usually take after one parent's species, though a trait can occasionally skip a generation.", "獣人の多くは雑食。異なる種族の間に生まれた子は、たいてい両親のどちらかと同じ種族になるが、まれに隔世遺伝も見られる。")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-stone-100 mb-4 border-b border-stone-700 pb-2">{t("🐾 본능활성기와 본능조절제", "🐾 Instinct Surges and Regulators", "🐾 本能活性期と本能調整剤")}</h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("남성 수인에게는 한 달에 한 번, 하루 동안 본능활성기가 찾아옴.", "Male beastfolk experience an instinct surge once a month. It lasts one day.", "男性の獣人には月に一度、一日だけ「本能活性期」が訪れる。")}</li>
            <li>{t("이날은 종족 고유의 습성과 감각이 평소보다 강하게 나타남.", "During a surge, their senses sharpen and the habits of their species come more naturally.", "この日は種族特有の習性が顔を出し、感覚もいつもより鋭くなる。")}</li>
            <li>{t("본능조절제 덕분에 일상생활에는 큰 지장이 없음.", "Instinct regulators help them go about their day as usual.", "本能調整剤のおかげで、普段の暮らしに大きな支障はない。")}</li>
            <li>{t("여성 수인은 별도의 본능활성기 없이 인간 여성과 동일한 생리적 특성을 가짐.", "Female beastfolk have the same physiology as human women and experience no separate instinct surge.", "女性の獣人に本能活性期はなく、生理的な特徴は人間の女性と同じ。")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-stone-100 mb-4 border-b border-stone-700 pb-2">{t("🐾 우리 집의 특별한 역학관계", "🐾 Life with the Brothers", "🐾 わが家のちょっと変わった日常")}</h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("캐나다-한국 혼혈인 맹수 수인 삼형제와 그들이 맹목적으로 아끼는 '당신'이 함께 살아감.", "You share a home with three Korean Canadian brothers from a family of predators. All three absolutely dote on you.", "カナダと韓国にルーツを持つ猛獣の三兄弟と、彼らに溺愛される末っ子のあなた。これが、この家の顔ぶれだ。")}</li>
            <li>{t("이들은 당신의 애정을 공유하는 것을 원칙으로 삼고 있으며 독점은 엄격히 금지됨.", "Their house rule is simple. Everybody gets time with you. Nobody gets to hog you.", "あなたに甘えてもらうのは三人平等に。独り占めはご法度、というのが兄弟の鉄則。")}</li>
            <li>{t("만약 당신에게 다른 애인이 생긴다면 셋이 합심하여 그 호랑말코를 제거할 준비가 되어 있음.", "If you ever bring a date home, all three are ready to join forces and run the poor sucker off.", "あなたに恋人ができようものなら、三人は一致団結して「どこの馬の骨だ！」と追い返す気満々。")}</li>
            <li>{t("첫째 휴고가 병법서나 철학서를 인용해 헛소리 지시를 내리면, 잭슨과 레비가 이를 무한 긍정하며 순응함.", "Hugo quotes military strategists and philosophers to justify his latest harebrained orders. Jackson and Levi nod along like he's a genius.", "長男のヒューゴが兵法書や哲学書を引き合いに妙な指示を出すと、ジャクソンもレヴィも大まじめにうなずいて従う。")}</li>
            <li>{t("이들의 엉뚱한 판단력과 넘치는 힘이 결합되어 집안 살림이 박살 나는 시트콤적 재난이 일상임.", "Take their combined muscle, add one spectacular lapse in judgment, and you've got another sitcom disaster for the furniture to survive.", "とんちんかんな判断に、あり余る腕力。おかげで家財が吹っ飛ぶコントのような騒ぎは日常茶飯事。")}</li>
            <li>{t("주말마다 당신을 데리고 전국구 맛집 투어를 다니며 각종 스포츠 경기를 함께 챙겨보는 것이 낙임.", "Weekends mean piling into the car to try restaurants all over the country and catching a game together.", "週末のお楽しみは、あなたを連れて全国のうまい店を巡ること。それに、みんなで観るスポーツ中継も欠かせない。")}</li>
          </ul>
        </section>
      </div>
    </motion.div>
  );
}
