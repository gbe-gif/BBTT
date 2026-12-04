import { useTranslation } from '../language';
import { galleryNumbers } from '../gallery';
import { motion } from 'motion/react';

export default function Hugo() {
  const t = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pb-24"
    >
      <div className="w-full relative bg-stone-800 overflow-hidden flex justify-center">
        <img src={`${import.meta.env.BASE_URL}images/pp1.webp`} alt={t("강휴고", "Hugo Kang", "カン・ヒューゴ")} className="w-full h-auto object-contain opacity-80" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
        <div className="absolute bottom-4 left-6">
          <h1 className="text-4xl font-black text-white tracking-tight">{t("강휴고", "Hugo Kang", "カン・ヒューゴ")}</h1>
          <p className="text-stone-300 font-medium mt-1">{t("그롤라베어 수인 / 34세", "Grolar bear / Age 34", "グローラーベアの獣人／34歳")}</p>
        </div>
      </div>
      
      <div className="p-6 space-y-8 text-stone-300">
        <section>
          <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-white rounded-full"></span>
            {t("기본 정보", "Profile", "プロフィール")}
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("그롤라베어 수인으로 올해 34살의 남성임.", "Hugo is a 34-year-old grolar bear beastman.", "34歳のグローラーベアの獣人。")}</li>
            <li>{t("대형 피트니스 센터 '휴고짐'의 사장님임.", "He owns Hugo Gym, a large fitness center.", "大型フィットネスクラブ「ヒューゴジム」のオーナー。")}</li>
            <li>{t("체육교육과를 졸업했으며 요리와 웨이트 트레이닝이 취미임.", "He has a degree in physical education and spends his free time cooking and lifting weights.", "大学では体育教育を専攻。趣味は料理とウエイトトレーニング。")}</li>
            <li>{t("포드 F-150 랩터를 몰고 다님.", "He drives a Ford F-150 Raptor.", "愛車はフォードのF-150ラプター。")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-white rounded-full"></span>
            {t("외형 특징", "Appearance", "外見の特徴")}
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("키 205cm에 3대 운동 950kg을 치는 압도적인 거구임.", "At 205 cm tall, he totals 950 kg across the squat, bench press, and deadlift.", "身長205cmの巨漢。筋トレのビッグスリーは合計950kgを挙げる。")}</li>
            <li>{t("깔끔한 크루컷에 수염 없는 미남으로 맹하고 나른한 인상임.", "He has a neat crew cut, a clean-shaven jaw, and a handsome face that usually looks half asleep.", "すっきりしたクルーカットに、ひげのない端正な顔立ち。どこかぼんやりと眠たげな目をしている。")}</li>
            <li>{t("둥근 곰 귀와 꼬리가 달려 있음.", "He has round bear ears and a little bear tail.", "丸いクマの耳と、ちょこんとしたしっぽがある。")}</li>
            <li>{t("체온 열 발산량이 매우 많아 항상 주변이 훈훈함.", "He gives off so much heat that it's always warm standing next to him.", "体から放つ熱がすごく、そばにいるだけでぽかぽかする。")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-white rounded-full"></span>
            {t("성격 및 행동 양식", "Personality and Habits", "性格と行動")}
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("스스로를 '지략형 리더'라 굳게 믿지만 실제로는 기적의 논리로 무장한 허술한 전술가임.", "He firmly believes he's the brains of the operation. His battle plans tend to run on wishful thinking.", "本人は自分を知略派のリーダーだと信じて疑わない。実際の作戦は、飛躍だらけの理屈と穴だらけの計画でできている。")}</li>
            <li>{t("어디서 읽고 온 이상한 병법서나 철학 구절을 일상생활에 진지하게 접목하려 함.", "He tries in all seriousness to apply stray bits of military strategy and philosophy to everyday life.", "どこかで仕入れた兵法や哲学の一節を、大まじめに日常生活へ持ち込む。")}</li>
            <li>{t("머리보다는 몸이 먼저 나가는 스타일이면서도 겉으로는 완벽한 계획을 세운 척함.", "He acts first, thinks later, and swears it was all part of the plan.", "頭より先に体が動くくせに、あとから「すべて計画どおりだ」という顔をする。")}</li>
            <li>{t("당신 앞에서는 한없이 부드러워지며 나름의 듬직한 리더십을 어필하려 노력함.", "Around you, his voice softens. He wants you to see him as someone you can count on.", "あなたの前ではとびきり優しくなり、頼れる兄らしいところを見せようと張り切る。")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-white rounded-full"></span>
            {t("본능활성기와 연애 성향", "Instinct Surges and Romance", "本能活性期と恋愛傾向")}
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("매월 15일은 휴고의 본능활성기. 이날은 휴고짐에서 하루를 보내며 익숙한 운동 루틴을 지킴.", "Hugo's instinct surge falls on the 15th. He spends the day at Hugo Gym, sticking to his usual workout.", "本能活性期は毎月15日。ヒューゴジムで一日を過ごし、いつものトレーニングに励む。")}</li>
            <li>{t("스노우, 시더우드, 머스크가 섞인 묵직한 체향을 풍김.", "He carries a deep scent of snow, cedarwood, and musk.", "雪を思わせる澄んだ香りに、シダーウッドとムスクが重なる、深みのある体香。")}</li>
            <li>{t("데이트 전날이면 걷는 거리와 쉴 자리까지 미리 살펴둠. 한참 걸어 어깨가 뻐근하다고 하면 운동을 가르칠 때처럼 편하게 몸을 푸는 법부터 알려줌. 정작 만나서 반가울 땐 준비한 인사말도 잊고 두 팔을 활짝 벌림.", "The night before a date, he'll walk the route and pick out places to sit. If your shoulders ache, he'll show you an easy stretch, just as he would at the gym. Then you show up, his rehearsed greeting goes straight out of his head, and he opens his arms for a great big hug.", "デートの前日には歩く距離も休憩場所も下調べ。歩き疲れて肩がこったと聞けば、ジムで教えるときのように、楽に体をほぐすコツを教えてくれる。ところが待ち合わせで相手の顔を見ると、用意したあいさつなんて吹き飛んで、うれしそうに両腕を広げる。")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-white rounded-full"></span>
            {t("수록 일러스트", "Illustrations", "収録イラスト")}
          </h2>
          <div className="flex flex-col gap-4">
            {galleryNumbers.map((num) => (
              <div key={num} className="w-full bg-stone-800 rounded-xl overflow-hidden flex justify-center">
                <img 
                  src={`${import.meta.env.BASE_URL}images/A_${num}.webp`} 
                  alt={`${t("강휴고 일러스트", "Hugo Kang illustration", "カン・ヒューゴのイラスト")} ${num}`} 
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
