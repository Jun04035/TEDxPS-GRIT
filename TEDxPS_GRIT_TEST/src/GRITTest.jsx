import React, { useState, useEffect } from "react";

// GRIT Value
const questions = [
  // Growth
  {
    category: "Growth",
    en: "I make it a habit to improve myself a little every day, no matter how small.",
    zh: "我习惯让自己每天都有一点进步，不管多小。",
    sub: "Fuel Within",
  },
  {
    category: "Growth",
    en: "I enjoy encouraging people around me to keep learning and growing together.",
    zh: "我喜欢鼓励身边的人，一起学习和成长。",
    sub: "Lighting the Way",
  },
  {
    category: "Growth",
    en: "I believe setting goals and working step by step is the best way to grow.",
    zh: "我相信设定目标并一步步努力，是最好的成长方式。",
    sub: "Chasing Horizons",
  },
  {
    category: "Growth",
    en: "I like sharing what I learn so that everyone can grow together.",
    zh: "我享受和别人分享所学，让大家都能变得更好。",
    sub: "Stronger Together",
  },
  // Resilience
  {
    category: "Resilience",
    en: "I keep going even when things feel overwhelming.",
    zh: "我常常在压力很大的时候，也会坚持把事情做好。",
    sub: "Fuel Within",
  },
  {
    category: "Resilience",
    en: "I try to stay optimistic after setbacks so others can see hope too.",
    zh: "我希望在挫折面前能带头乐观，让大家看到希望。",
    sub: "Lighting the Way",
  },
  {
    category: "Resilience",
    en: "I see failures as motivation to keep moving forward.",
    zh: "我觉得失败能让我更有动力，继续向前。",
    sub: "Chasing Horizons",
  },
  {
    category: "Resilience",
    en: "I stand with my team when challenges come, so we get through them together.",
    zh: "我愿意在团队遇到困难时，陪大家一起撑过去。",
    sub: "Stronger Together",
  },
  // Inclusion
  {
    category: "Inclusion",
    en: "I treat people with fairness and respect in every situation.",
    zh: "我相信不管在什么情况下，都应该公平尊重地对待别人。",
    sub: "Fuel Within",
  },
  {
    category: "Inclusion",
    en: "I make sure people around me feel they belong in the team.",
    zh: "我希望身边的人都能感觉到自己属于这个团队。",
    sub: "Lighting the Way",
  },
  {
    category: "Inclusion",
    en: "I believe diverse perspectives lead to better results.",
    zh: "我觉得多元的意见和想法能带来更好的结果。",
    sub: "Chasing Horizons",
  },
  {
    category: "Inclusion",
    en: "I invite others to join the conversation and contribute their ideas.",
    zh: "我习惯主动邀请别人发言，让他们有机会贡献想法。",
    sub: "Stronger Together",
  },
  // Tenacity
  {
    category: "Tenacity",
    en: "I keep pushing through challenges without giving up easily.",
    zh: "我习惯在遇到难题时坚持到底，不轻易放弃。",
    sub: "Fuel Within",
  },
  {
    category: "Tenacity",
    en: "I use my persistence to inspire others to keep going too.",
    zh: "我希望用自己的坚持，让别人也有力量继续前进。",
    sub: "Lighting the Way",
  },
  {
    category: "Tenacity",
    en: "I stay committed to long-term goals with patience and perseverance.",
    zh: "我觉得长期目标值得我用耐心和毅力去坚持。",
    sub: "Chasing Horizons",
  },
  {
    category: "Tenacity",
    en: "I like sticking with my team until we succeed together.",
    zh: "我喜欢和团队一起咬紧牙关，直到共同成功。",
    sub: "Stronger Together",
  },
];

// GRIT Value
const categoriesInfo = {
  Growth: {
    description: "The mindset of continuous learning and improvement.",
    zh: "成长 → 持续学习与不断进步的心态。",
    text: "你乐于探索，不断给自己充电与成长。即使前路未知，你依然愿意尝试新事物，稳步积累经验。这种持续学习的精神，让你在每一次进步中变得更强。",
  },
  Resilience: {
    description: "The ability to recover from setbacks and keep going.",
    zh: "韧性 → 从挫折中恢复并坚持前行的能力",
    text: "当困难来临，你能沉着应对，不轻言放弃。每一次跌倒都是重新站起来的机会，你用坚持和勇气让自己不断前行，成为他人眼中的可靠力量。",
  },
  Inclusion: {
    description: "Ensuring everyone feels part of the mission.",
    zh: "包容 → 让每个人都融入使命",
    text: "你相信每个人都有独特价值，并努力让每个人都感受到被尊重和被接纳。你的宽容与理解让团队更紧密，氛围更温暖，大家愿意一同努力达成目标。",
  },
  Tenacity: {
    description: "Determined persistence in the face of challenges.",
    zh: "坚毅 → 面对挑战时坚定不移的坚持",
    text: "你心中有目标，无论多么艰难，都不轻易动摇。你的毅力与专注让你一步步接近理想，同时也激励身边的人坚持不懈。你用行动证明了坚持的力量。",
  },
};

// GRIT strength
const subCategoryDescriptions = {
  "Fuel Within": {
    keyword: "Inner drive, discipline, motivation",
    text: "You carry a fire that pushes you forward, even in silence. Your discipline and determination keep you moving when others might stop. This inner strength makes you a steady force in pursuit of what matters.",
    zh: "你心中有一团火，默默地推动你前行。即使别人可能停下，你的自律与决心仍让你不断迈步。这份内在的力量，使你成为追求重要目标时稳健而坚定的力量。",
  },
  "Lighting the Way": {
    keyword: "Inspiring others, showing direction",
    text: "You shine brightest when others need hope. By showing courage, optimism, and clarity, you give people a reason to keep going. You remind us that leadership is about sparking possibility, not just giving instructions.",
    zh: "当他人需要希望时，你闪耀得最明亮。通过展现勇气、乐观与清晰，你给予身边的人继续前行的理由。你提醒我们，领导力不仅是发号施令，更是点燃可能性的火花。",
  },
  "Chasing Horizons": {
    keyword: "Focus, ambition, persistence toward goals",
    text: "You thrive on pursuing big visions. While others may be distracted, you hold focus and energy for the long journey ahead. You remind us that grit is not just about today—it’s about seeing the horizon and daring to reach it.",
    zh: "你在追求宏大愿景中充满活力。即使周围的人分心，你依然保持专注和精力，为长远的旅程准备着。你提醒我们，坚毅不仅关乎今天，而是看见远方、敢于追求的勇气。",
  },
  "Stronger Together": {
    keyword: "Teamwork, collaboration, shared strength",
    text: "You believe grit is greater when shared. You lift others, unite groups, and turn challenges into collective victories. You remind us that resilience is stronger when we walk the path together.",
    zh: "你相信，坚毅在分享中更强大。你扶持他人，凝聚团队，将挑战化为集体的胜利。你提醒我们，当我们一起前行时，韧性才更为有力。",
  },
};

export default function App() {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [page, setPage] = useState(0);

  const handleChange = (index, value) => {
    const updated = [...answers];
    updated[index] = value;
    setAnswers(updated);
  };

  const handleNext = () => {
    if (answers.slice(page * 4, page * 4 + 4).includes(null)) {
      alert("Please answer all questions before continuing.");
      return;
    }
    setPage(page + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRestart = () => {
    setAnswers(Array(questions.length).fill(null));
    setPage(0);
    setStarted(false);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const calculateScores = () => {
    const scores = { Growth: 0, Resilience: 0, Inclusion: 0, Tenacity: 0 };
    const subScores = {
      "Fuel Within": 0,
      "Lighting the Way": 0,
      "Chasing Horizons": 0,
      "Stronger Together": 0,
    };
    questions.forEach((q, i) => {
      scores[q.category] += answers[i] || 0;
      subScores[q.sub] += answers[i] || 0;
    });
    const highestSub = Object.entries(subScores).reduce((a, b) =>
      b[1] > a[1] ? b : a
    );
    return { scores, highestSub };
  };

  // Landing page
  if (!started) {
    return (
      <div className="p-6 max-w-2xl mx-auto text-center">
        <h1 className="text-2xl md:text-xl mb-4">
          GRIT is the fire within that keeps you moving forward, even in the
          face of challenges—unyielding courage and determination that push you
          toward your goals. This questionnaire will help you discover your
          personal GRIT scores and reveal your strongest GRIT strengths.
        </h1>
        <h2 className="text-2xl md:text-xl mb-6">
          GRIT
          是推动我们前行的驱动力，让我们即使面对困难也不轻言放弃。以坚毅点燃勇气，于逆境中绽放光芒，让我们不断迈向目标。通过这个问卷，你将了解自己的
          GRIT 指数和力量。
        </h2>
        <p className="text-gray-700 mb-6 text-base md:text-lg">
          Take your time, reflect honestly, and see what makes your perseverance
          unique.
        </p>
        <p className="text-gray-700 mb-6 text-base md:text-lg">
          请慢慢作答，诚实地感受你的坚持与潜力
        </p>
        <button
          onClick={() => {
            setStarted(true);
            setTimeout(
              () => window.scrollTo({ top: 0, behavior: "smooth" }),
              0
            );
          }}
          className="px-6 py-3 bg-blue-600 text-white rounded text-lg"
        >
          Start Test
        </button>
      </div>
    );
  }

  // Result page
  if (page * 4 >= questions.length) {
    const { scores, highestSub } = calculateScores();

    return (
      <div className="p-6 max-w-2xl mx-auto text-center">
        <h1 className="text-3xl font-bold mb-6">GRIT SCORE</h1>

        <div className="grid grid-cols-1 gap-4 mb-6 text-left">
          {Object.entries(scores).map(([k, v]) => (
            <div key={k} className="p-4 border rounded shadow">
              <p className="font-semibold mb-1">
                {k}: {categoriesInfo[k].description}
              </p>
              <p className="text-gray-600 font-bold mb-2">
                {categoriesInfo[k].zh}
              </p>
              <p className="text-gray-600 mb-2">{categoriesInfo[k].text}</p>
              <p className="text-lg font-bold">Score: {v}</p>
            </div>
          ))}
        </div>

        <h2 className="text-xl font-bold mb-2">
          Highest Scoring GRIT Strength
        </h2>
        <div className="p-4 border rounded shadow mb-6 text-left">
          <h3 className="font-semibold">{highestSub?.[0]}</h3>
          <p className="font-medium text-gray-700 mb-1">
            Keyword: {subCategoryDescriptions[highestSub?.[0]]?.keyword}
          </p>
          <p className="mb-2">
            {subCategoryDescriptions[highestSub?.[0]]?.text}
          </p>
          <p className="mb-2 text-gray-600">
            {subCategoryDescriptions[highestSub?.[0]]?.zh}
          </p>
          <p className="text-lg font-bold mt-1">Score: {highestSub?.[1]}</p>
        </div>

        <button
          onClick={handleRestart}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Restart Test
        </button>
      </div>
    );
  }

  // Questionnaire page
  const currentCategory = questions[page * 4].category;
  const currentDescription = categoriesInfo[currentCategory].description;
  const currentDescriptionZh = categoriesInfo[currentCategory].zh;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">GRIT Test - {currentCategory}</h1>
      <p className="text-gray-700 mb-1">{currentDescription}</p>
      <p className="text-gray-600 mb-4">{currentDescriptionZh}</p>

      {questions.slice(page * 4, page * 4 + 4).map((q, i) => (
        <div key={i} className="mb-6 p-4 border rounded">
          <p className="mb-2">{q.en}</p>
          <p className="text-gray-600 mb-2">{q.zh}</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                onClick={() => handleChange(page * 4 + i, num)}
                className={`px-3 py-1 border rounded ${
                  answers[page * 4 + i] === num
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      ))}

      <div className="mb-2">
        <div className="h-2 bg-gray-200 rounded">
          <div
            className="h-2 bg-green-500 rounded"
            style={{ width: `${(page + 1) * 25}%` }}
          />
        </div>
      </div>

      <button
        onClick={handleNext}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Next
      </button>
    </div>
  );
}
