import { useTranslation } from '../language';
import { galleryNumbers } from '../gallery';
import { motion } from 'motion/react';

export default function Levi() {
  const t = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pb-24"
    >
      <div className="w-full relative bg-stone-800 overflow-hidden flex justify-center">
        <img src={`${import.meta.env.BASE_URL}images/pp3.webp`} alt={t("강레비", "Levi Kang")} className="w-full h-auto object-contain opacity-80" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
        <div className="absolute bottom-4 left-6">
          <h1 className="text-4xl font-black text-sky-400 tracking-tight">{t("강레비", "Levi Kang")}</h1>
          <p className="text-stone-300 font-medium mt-1">{t("카네코르소 수인 / 29세", "Cane Corso / Age 29")}</p>
        </div>
      </div>
      
      <div className="p-6 space-y-8 text-stone-300">
        <section>
          <h2 className="text-xl font-bold text-sky-400 mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-sky-400 rounded-full"></span>
            {t("기본 정보", "Profile")}
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("카네코르소 수인으로 올해 29살의 남성임.", "Levi is a 29-year-old Cane Corso beastman.")}</li>
            <li>{t("약학대학원을 졸업하고 현재 창고형 약국에서 약사로 근무 중임.", "After graduate school in pharmacy, he became a pharmacist at a warehouse-style drugstore.")}</li>
            <li>{t("집안의 살균과 방역을 책임지는 것이 취미임.", "Keeping the house disinfected and pest-free counts as a hobby in his book.")}</li>
            <li>{t("안전한 볼보 XC90을 운전함.", "He drives a Volvo XC90 for its safety features.")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-sky-400 mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-sky-400 rounded-full"></span>
            {t("외형 특징", "Appearance")}
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("키 192cm에 3대 운동 820kg을 기록하는 근육질 체형임.", "He's 192 cm tall, muscular, and totals 820 kg across the squat, bench press, and deadlift.")}</li>
            <li>{t("단정한 짧은 머리에 수염은 없으나 인상이 매우 험악한 미남임.", "He keeps his hair short and his jaw clean-shaven. He's handsome, if a little intimidating.")}</li>
            <li>{t("카네코르소의 귀와 꼬리가 달려 있음.", "He has the ears and tail of a Cane Corso.")}</li>
            <li>{t("항상 따뜻하고 안정적인 체온을 유지함.", "He always feels comfortably warm.")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-sky-400 mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-sky-400 rounded-full"></span>
            {t("성격 및 행동 양식", "Personality and Habits")}
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("뛰어난 수재지만 타인의 의도나 인과관계를 엉뚱하게 파악하는 맥락맹임.", "He's brilliant, yet somehow comes up with the strangest explanations for people's motives and how things happened.")}</li>
            <li>{t("형들 중 가장 어른스럽고 진지한 태도를 보이나 입만 열면 핀트가 어긋난 헛소리를 함.", "He looks like the most mature and serious of the three. Then he opens his mouth and completely misses the point.")}</li>
            <li>{t("심각한 건강염려증과 안전과민증이 있어 뜬금없이 과한 영양제를 먹이거나 헬멧을 씌우려 듦.", "He worries so much about health and safety that he'll appear out of nowhere with an armful of supplements or a helmet for you.")}</li>
            <li>{t("당신을 세상에서 가장 연약한 존재인 양 다정하고 세심하게 과보호함.", "He's gentle and attentive with you, fussing as if you were the most fragile person on earth.")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-sky-400 mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-sky-400 rounded-full"></span>
            {t("본능활성기와 연애 성향", "Instinct Surges and Romance")}
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-2 leading-relaxed break-keep">
            <li>{t("매월 9일은 레비의 본능활성기. 이날은 자기 방에서 조용히 쉬며 하루를 보냄.", "Levi's instinct surge falls on the 9th. He spends the day resting quietly in his room.")}</li>
            <li>{t("포멜로, 코튼, 앰버가 섞인 포근하고 안정적인 체향을 풍김.", "He smells of pomelo, cotton, and amber, a soft and comforting combination.")}</li>
            <li>{t("피곤해 보이는 연인에게 무슨 일이 있었냐고 낮은 목소리로 물어봄. 끼니를 걸렀다는 대답에는 말투가 단호해짐. 따뜻한 밥을 차리고 곁에 앉아 있다가, 다음엔 스스로 챙겨 먹겠다는 약속까지 받아야 마음을 놓음.", "When his partner looks tired, Levi asks what happened in a low, gentle voice. Tell him you skipped lunch and that voice gets firm. He'll cook you a hot meal and sit with you while you eat. Only when you promise to look after yourself next time does he finally relax.")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-sky-400 mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-sky-400 rounded-full"></span>
            {t("수록 일러스트", "Illustrations")}
          </h2>
          <div className="flex flex-col gap-4">
            {galleryNumbers.map((num) => (
              <div key={num} className="w-full bg-stone-800 rounded-xl overflow-hidden flex justify-center">
                <img 
                  src={`${import.meta.env.BASE_URL}images/C_${num}.webp`} 
                  alt={`${t("강레비 일러스트", "Levi Kang illustration")} ${num}`} 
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
