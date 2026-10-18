import React, { useState } from 'react';
import { X, ShieldAlert, Cpu, Sparkles, Brain, Lock, CheckCircle2, RefreshCw } from 'lucide-react';
import type { Language } from '../i18n/translations';
import { TRANSLATIONS } from '../i18n/translations';

interface AiEraCognitiveShieldModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

interface ReframeCard {
  trigger: string;
  triggerBn: string;
  trap: string;
  trapBn: string;
  superhumanReframe: string;
  superhumanReframeBn: string;
}

const REFRAMES: ReframeCard[] = [
  {
    trigger: '"Why practice writing or speaking if AI can generate anything in seconds?"',
    triggerBn: '"এআই যেখানে মুহূর্তেই যেকোনো লেখা বা অডিও বানিয়ে দিচ্ছে, সেখানে নিজে অনুশীলন করার কী দরকার?"',
    trap: 'Cognitive Atrophy & Loss of Original Thought. Delegating your thinking makes your mind weak and easily manipulated.',
    trapBn: 'মানসিক অবক্ষয় ও নিজস্ব চিন্তাশক্তির বিলুপ্তি। নিজের চিন্তার ভার মেশিনের ওপর ছেড়ে দিলে ব্যক্তি দুর্বল ও পরনির্ভরশীল হয়ে পড়ে।',
    superhumanReframe: 'In the AI era, authentic human conviction, vocal clarity, and emotional presence are 100x rarer and more valuable than generic AI content.',
    superhumanReframeBn: 'এআই যুগে জেনেরিক কনটেন্ট সস্তা, কিন্তু খাঁটি মানবিক আত্মবিশ্বাস, স্পষ্ট উচ্চারণ ও বাস্তব সংযোগ শতগুণ বেশি মূল্যবান ও দুর্লভ।',
  },
  {
    trigger: '"I have to learn 50 new AI tools every week or I will be obsolete."',
    triggerBn: '"প্রতি সপ্তাহে ৫০টি নতুন এআই টুল শিখতে হবে, নইলে আমি পিছিয়ে পড়ব।"',
    trap: 'The "Illusion of Competence" & Infinite Bookmark Hoarding. Zero real execution happens.',
    trapBn: 'ভুয়া উৎপাদনশীলতার ফাঁদ ও সীমাহীন বুকমার্ক জমানো। কিন্তু দিনশেষে কোনো বাস্তব কাজই সম্পন্ন হয় না।',
    superhumanReframe: 'Tools change weekly. Keystone habits (waking up early, deep reading, client hunting, mental stillness) remain permanent across decades.',
    superhumanReframeBn: 'টুল প্রতি সপ্তাহে বদলাবে। কিন্তু মূল মানবিক অভ্যাসগুলো (সকালে ওঠা, গভীর মনোযোগে বই পড়া, ক্লায়েন্ট সন্ধান, মানসিক স্থিরতা) যুগ যুগ ধরে কার্যকর।',
  },
  {
    trigger: '"I will just do it later; everything moves so fast that I feel overwhelmed."',
    triggerBn: '"পরে করব; পৃথিবী এত দ্রুত বদলাচ্ছে যে আমি মানসিকভাবে ক্লান্ত হয়ে পড়ছি।"',
    trap: 'Existential Dread disguised as procrastination. You scroll AI news to escape the discomfort of doing the work.',
    trapBn: 'কাজের অস্বস্তি বা ভয় এড়াতে এআই বা সোশ্যাল মিডিয়ার নিউজ স্ক্রল করে সময় নষ্ট করা।',
    superhumanReframe: 'Action dissolves existential dread. Doing 10 minutes of still meditation and 2 minutes of real work beats 4 hours of doomscrolling.',
    superhumanReframeBn: 'কাজে নামলেই সকল দ্বিধাদ্বন্দ্ব দূর হয়। ৪ ঘণ্টা নিউজ ফিড স্ক্রল করার চেয়ে ১০ মিনিট গভীর ধ্যান ও ২ মিনিট কাজ করা বহুগুণ শক্তিশালী।',
  },
];

export const AiEraCognitiveShieldModal: React.FC<AiEraCognitiveShieldModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const t = TRANSLATIONS[lang];
  const [activeReframeIdx, setActiveReframeIdx] = useState(0);
  const [detoxCompleted, setDetoxCompleted] = useState<Record<number, boolean>>({
    0: true,
    1: false,
    2: false,
    3: false,
  });

  if (!isOpen) return null;

  const currentReframe = REFRAMES[activeReframeIdx];

  const toggleDetoxStep = (idx: number) => {
    setDetoxCompleted((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const detoxProtocols = [
    {
      title: lang === 'bn' ? '১. সকালে ঘুম থেকে ওঠার প্রথম ১০ মিনিট নো-স্ক্রিন' : '1. Zero Screens First 10 Minutes After Waking',
      desc: lang === 'bn' ? 'ফোন স্পর্শ করবেন না। মস্তিষ্ককে নিজস্ব প্রাকৃতিক ডোপামিন লেভেলে স্থির হতে দিন।' : 'Do not touch your phone. Protect your brain from algorithmic baseline hijacking.',
    },
    {
      title: lang === 'bn' ? '২. একক-ট্যাব ডিপ ওয়ার্ক (সিঙ্গেল-টাস্কিং)' : '2. Single-Tab Deep Work Execution',
      desc: lang === 'bn' ? 'কাজের সময় সোশ্যাল মিডিয়া ও অপ্রয়োজনীয় ব্রাউজার ট্যাব সম্পূর্ণ বন্ধ রাখুন।' : 'Close all unrelated tabs. AI multi-tasking fragments attention by 40%.',
    },
    {
      title: lang === 'bn' ? '৩. দৈনিক ৩০ মিনিট ফিজিক্যাল বই পাঠ' : '3. 30 Minutes of Physical Book Reading',
      desc: lang === 'bn' ? 'স্ক্রিনের আলো ছাড়া বই পড়া নিউরাল পাথওয়ে পুনর্গঠন করে।' : 'Deep non-fiction reading trains sustained cognitive endurance.',
    },
    {
      title: lang === 'bn' ? '৪. রাত ১০টায় ডিজিটাল ডিটক্স ও ফোন দূরে রাখা' : '4. 10:00 PM Night Dopamine Lockout',
      desc: lang === 'bn' ? 'বিছানা থেকে দূরে ফোন চার্জে দিন। রাতে নীল আলো থেকে চোখ বাঁচান।' : 'Park phone in another room to safeguard circadian sleep and mental fortitude.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-6 overflow-hidden max-h-[90vh] overflow-y-auto">
        
        {/* Glow Effects */}
        <div className="absolute -top-32 -right-32 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-2 text-indigo-400 mb-2">
          <Brain className="w-6 h-6 text-indigo-400" />
          <h2 className="text-xl font-bold text-white m-0">
            {t.aiEraTitle}
          </h2>
        </div>
        <p className="text-xs text-slate-300 mb-6">
          {t.aiEraSubtitle}
        </p>

        {/* Philosophy Card: What AI Cannot Replace */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/60 via-slate-900 to-purple-950/60 border border-indigo-800/40 mb-6">
          <div className="flex items-start space-x-3">
            <Cpu className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <span className="font-bold text-white text-sm block">
                {lang === 'bn' ? 'এআই বিপ্লবে সুপারহিউম্যান মানসিকতা:' : 'The Superhuman Mindset in the AI Era:'}
              </span>
              <p className="text-slate-300">
                {lang === 'bn' 
                  ? 'এআই টেক্সট ও কোড জেনারেট করতে পারে, কিন্তু এটি আপনার হয়ে সকালে ৭:৩০ টায় উঠতে পারবে না, পানি খেতে পারবে না, কিংবা ক্লায়েন্টের সাথে সৎ আত্মবিশ্বাসের সাথে কথা বলতে পারবে না। মূল মানবীয় শৃঙ্খলা এখন বিশ্বের সবচেয়ে মূল্যবান মুদ্রা।'
                  : 'AI can generate endless content, but it cannot wake up early for you, do your pushups, drink water, or look a client in the eye with authentic conviction. Raw discipline is the ultimate competitive moat.'}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Cognitive Reframe */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{lang === 'bn' ? 'মানসিক দ্বিধাদ্বন্দ্ব দূরীকরণ (কগনিটিভ রিফ্রেম)' : 'AI Existential Paralysis Circuit Breaker'}</span>
            </h3>
            <button
              onClick={() => setActiveReframeIdx((prev) => (prev + 1) % REFRAMES.length)}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center space-x-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>{lang === 'bn' ? 'পরবর্তী ভাবনা' : 'Next Trigger'}</span>
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div className="text-xs">
              <span className="text-rose-400 font-bold block mb-1">
                {lang === 'bn' ? '❌ মনের বিভ্রান্তিকর চিন্তা:' : '❌ The Modern AI Trap:'}
              </span>
              <p className="italic text-slate-300 font-medium bg-rose-950/20 p-2.5 rounded-lg border border-rose-900/30">
                {lang === 'bn' ? currentReframe.triggerBn : currentReframe.trigger}
              </p>
            </div>

            <div className="text-xs">
              <span className="text-amber-400 font-semibold block mb-0.5">
                {lang === 'bn' ? '⚠️ কেন এটি আলসেমির ফাঁদ:' : '⚠️ Why this triggers paralysis:'}
              </span>
              <p className="text-slate-400">
                {lang === 'bn' ? currentReframe.trapBn : currentReframe.trap}
              </p>
            </div>

            <div className="text-xs pt-1 border-t border-slate-800/80">
              <span className="text-emerald-400 font-bold block mb-1">
                {lang === 'bn' ? '⚡ সুপারহিউম্যান সত্য ও বাস্তবতা:' : '⚡ The Superhuman Reframe:'}
              </span>
              <p className="text-white font-medium bg-emerald-950/20 p-2.5 rounded-lg border border-emerald-900/30">
                {lang === 'bn' ? currentReframe.superhumanReframeBn : currentReframe.superhumanReframe}
              </p>
            </div>
          </div>
        </div>

        {/* 4-Step Dopamine Detox Protocol */}
        <div>
          <h3 className="text-sm font-bold text-white flex items-center space-x-2 mb-3">
            <Lock className="w-4 h-4 text-emerald-400" />
            <span>{lang === 'bn' ? 'অ্যালগরিদমিক ডোপামিন ডিটক্স প্রোটোকল' : 'Algorithmic Dopamine Detox Protocol'}</span>
          </h3>

          <div className="space-y-2">
            {detoxProtocols.map((item, idx) => (
              <div
                key={idx}
                onClick={() => toggleDetoxStep(idx)}
                className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center justify-between transition ${
                  detoxCompleted[idx]
                    ? 'bg-emerald-950/30 border-emerald-500/40'
                    : 'bg-slate-800/50 border-slate-700/60 hover:border-slate-600'
                }`}
              >
                <div className="space-y-0.5 pr-2">
                  <span className={`font-semibold ${detoxCompleted[idx] ? 'text-emerald-300' : 'text-slate-200'}`}>
                    {item.title}
                  </span>
                  <p className="text-[11px] text-slate-400">{item.desc}</p>
                </div>
                <div className="shrink-0">
                  <CheckCircle2
                    className={`w-5 h-5 ${detoxCompleted[idx] ? 'text-emerald-400 fill-emerald-400/20' : 'text-slate-600'}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Action */}
        <div className="mt-6 pt-4 border-t border-slate-800 text-center">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition text-xs"
          >
            {lang === 'bn' ? 'প্রোটোকলে ফিরে যান এবং কাজে নামুন' : 'Lock In Protocol & Execute Today'}
          </button>
        </div>

      </div>
    </div>
  );
};
