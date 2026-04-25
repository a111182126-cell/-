/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  User, 
  MapPin, 
  Anchor, 
  Compass, 
  Mail, 
  Calendar, 
  Droplets, 
  ShieldCheck, 
  Target, 
  Clock, 
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Camera,
  Heart
} from "lucide-react";

// Types
type Page = "about" | "skills" | "india";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("about");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { id: "about", label: "個人簡介", icon: User },
    { id: "skills", label: "專業特質", icon: Anchor },
    { id: "india", label: "印度挑戰", icon: Compass },
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-brand-200 selection:text-brand-900">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-200">
                <Anchor size={24} />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-800">
                陳柏亘 <span className="text-brand-600">.</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id as Page)}
                  className={`nav-link text-slate-600 ${
                    currentPage === item.id ? "nav-link-active" : ""
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <a
                href="mailto:a111182126@nkust.edu.tw"
                className="bg-brand-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-brand-700 transition-all shadow-md shadow-brand-100 hover:scale-105 active:scale-95"
              >
                聯絡我
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-md text-slate-600 hover:bg-slate-100"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass border-t border-slate-100"
            >
              <div className="px-4 py-6 space-y-4">
                {navigation.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentPage(item.id as Page);
                      setIsMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all ${
                      currentPage === item.id 
                        ? "bg-brand-50 text-brand-600 font-semibold" 
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <item.icon size={20} />
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {currentPage === "about" && <AboutPage />}
            {currentPage === "skills" && <SkillsPage />}
            {currentPage === "india" && <IndiaPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center gap-6 mb-8 text-slate-400">
             <Anchor size={20} />
             <Compass size={20} />
             <Target size={20} />
          </div>
          <p className="text-slate-500 text-sm">
            © 2026 陳柏亘 Bo-Geng Chen. All rights reserved.
          </p>
          <p className="text-slate-400 text-xs mt-2 font-mono">
            NKUST Department of Maritime Information and Technology
          </p>
        </div>
      </footer>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="grid lg:grid-cols-12 gap-12 items-start">
      {/* Bio Section */}
      <div className="lg:col-span-7 space-y-8">
        <section>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 text-brand-600 rounded-full text-sm font-semibold mb-4"
          >
            <ShieldCheck size={16} />
            <span>航海科專業背景</span>
          </motion.div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
            踏實執行，<br />
            <span className="text-brand-600">專注於每一個當下。</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
            我叫 <span className="font-bold text-slate-900">陳柏亘</span>，目前就讀於高雄科技大學航海科五專四年級。
            在航海專業的薰陶下，我深信「紀律與責任」是成功的基石。
          </p>
          
          <div className="flex flex-wrap gap-4">
             <div className="flex items-center gap-2 text-slate-500 bg-white px-4 py-2 rounded-lg border border-slate-200">
               <Calendar size={18} className="text-brand-500" />
               <span>2007.07.03 (Cancer)</span>
             </div>
             <div className="flex items-center gap-2 text-slate-500 bg-white px-4 py-2 rounded-lg border border-slate-200">
               <Droplets size={18} className="text-brand-500" />
               <span>B Type</span>
             </div>
             <div className="flex items-center gap-2 text-slate-500 bg-white px-4 py-2 rounded-lg border border-slate-200">
               <MapPin size={18} className="text-brand-500" />
               <span>Kaohsiung, Taiwan</span>
             </div>
          </div>
        </section>

        <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <User className="text-brand-600" />
            關於我
          </h2>
          <div className="space-y-4 text-slate-600 leading-relaxed">
            <p>
              在學期間，我培養了良好的紀律觀念與責任感。航海專業的訓練讓我習慣「按部就班」完成任務，並學習在壓力下保持冷靜。
            </p>
            <p>
              我的個性踏實、做事細心，對於交辦事項都會確實完成，不會推卸責任。遇到不熟悉的領域，我願意主動向他人請教並持續學習。
            </p>
            <p>
              我希望透過這份工作累積實務經驗，提升個人溝通與應對能力，並為團隊創造價值。
            </p>
          </div>
        </section>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="p-6 bg-slate-900 rounded-3xl text-white">
            <h3 className="text-brand-400 font-bold mb-2">核心價值</h3>
            <p className="text-slate-300 text-sm">
              在變動的大海中，唯一不變的是對細節的堅持與對崗位的熱忱。
            </p>
          </div>
          <div className="p-6 bg-brand-600 rounded-3xl text-white">
            <h3 className="text-brand-100 font-bold mb-2">未來願景</h3>
            <p className="text-brand-50 text-sm">
              結合航海紀律與現代化溝通技巧，成為全方位的專業職人。
            </p>
          </div>
        </div>
      </div>

      {/* Profile Image & Contact */}
      <div className="lg:col-span-5 space-y-8">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-amber-400 rounded-[2rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl bg-slate-100">
            {/* To use your own photo: Upload an image named "profile.png" to the public/root folder */}
            <img 
              src="/profile.png" 
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1544648151-536783685501?q=80&w=1000&auto=format&fit=crop";
              }}
              alt="Chen Bo-Geng Profile" 
              className="w-full h-full object-cover"
            />
            {/* Overlay description for the playful image if they had one */}
            <div className="absolute bottom-6 left-6 right-6 p-4 glass rounded-2xl">
              <p className="text-xs font-bold text-brand-600 uppercase tracking-widest mb-1">NKUST - 航海科</p>
              <p className="text-slate-800 font-semibold">五專四年級生</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-800">聯絡資訊</h3>
          <a 
            href="mailto:a111182126@nkust.edu.tw"
            className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 hover:border-brand-200 hover:shadow-md transition-all group"
          >
            <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">電子郵件</p>
              <p className="text-slate-800 font-medium truncate">a111182126@nkust.edu.tw</p>
            </div>
          </a>
          
          <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100">
             <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
               <Clock size={20} />
             </div>
             <div>
               <p className="text-xs text-slate-400 font-medium">目前的目標</p>
               <p className="text-slate-800 font-medium">累積職場經驗 與 實習預備</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SkillsPage() {
  const skills = [
    {
      title: "專業紀律",
      description: "受過航海專業訓練，習慣於規律的生活節奏與對規則的敬畏。",
      icon: ShieldCheck,
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      title: "壓力處理",
      description: "在海上作業需要極高的專注度，讓我在面對突發狀況時能先思考後行動。",
      icon: Target,
      color: "bg-amber-50 text-amber-600"
    },
    {
      title: "執行力",
      description: "踏實穩重，對於交辦事項不推諉，追求任務的絕對完成。",
      icon: Clock,
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "團隊溝通",
      description: "船上作業重視協作，善於傾聽與精準傳達訊息。",
      icon: User,
      color: "bg-purple-50 text-purple-600"
    }
  ];

  return (
    <div className="space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">核心能力與專業特質</h2>
        <p className="text-slate-500 text-lg leading-relaxed">
          航海科學不只是教我們如何開船，更是在形塑一個人對「責任」與「自律」的理解。
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {skills.map((skill, index) => (
          <div key={index} className="p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className={`w-14 h-14 ${skill.color} rounded-2xl flex items-center justify-center mb-6`}>
              <skill.icon size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{skill.title}</h3>
            <p className="text-slate-500 leading-relaxed text-sm">
              {skill.description}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[3rem] p-8 sm:p-12 text-white relative overflow-hidden">
        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold">教育背景</h3>
            <div className="space-y-8">
              <div className="relative pl-8 border-l-2 border-brand-500/30">
                <div className="absolute -left-2.5 top-0 w-5 h-5 bg-brand-500 rounded-full border-4 border-slate-900"></div>
                <div>
                  <p className="text-brand-400 font-bold text-sm mb-1 uppercase tracking-wider">2022 - 至今</p>
                  <h4 className="text-xl font-bold">國立高雄科技大學 (NKUST)</h4>
                  <p className="text-slate-400 mt-1">航海科 五專部 五年制第四年</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium">航海術</span>
                    <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium">船舶通訊</span>
                    <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium">海上安全與救生</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
             <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                <p className="text-slate-400 text-sm italic mb-4">"在變動的大海中，穩定是唯一的出路。"</p>
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-brand-500 flex items-center justify-center font-bold">B</div>
                   <p className="font-bold">陳柏亘 <span className="text-slate-400 font-normal">個人金句</span></p>
                </div>
             </div>
             <motion.img 
                animate={{ rotate: [0, 5, 0, -5, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                src="https://images.unsplash.com/photo-1510526339034-7bc77a157523?q=80&w=1000&auto=format&fit=crop" 
                alt="Maritime Theme" 
                className="rounded-3xl h-48 object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700"
             />
          </div>
        </div>
      </div>
    </div>
  );
}

function IndiaPage() {
  const dailyLogs = [
    { 
      day: "D1 (4/2)", 
      title: "墜落德里、首晚月台露宿", 
      content: "15:00 抵達德里 IGI 機場。集體前往新德里火車站。不進旅館，在月台大廳尋找空地，鋪開塑膠布與報紙，9人圍成一圈露宿。" 
    },
    { 
      day: "D2 (4/3)", 
      title: "鐵軌上的漂流、SL 車廂生存", 
      content: "搭乘 SL 臥鋪火車往瓦拉納西。體驗無冷氣、煤灰飛揚的車廂。如果舖位被佔，直接鋪報紙睡在地板或走道上。" 
    },
    { 
      day: "D3 (4/4)", 
      title: "死亡之城、恆河階梯露宿", 
      content: "穿過迷宮般的舊城抵達恆河邊。參加震撼人心的恆河晚祭。當晚在 Dashashwamedh Ghat 階梯卡位睡去。" 
    },
    { 
      day: "D4 (4/5)", 
      title: "街道生存實踐、極致靈魂衝擊", 
      content: "前往焚屍場 (Manikarnika Ghat) 觀察生命的終結。隨後挑戰睡在舊城窄巷或火車站前的街道，與三輪車與野狗為鄰。" 
    },
    { 
      day: "D5 (4/6)", 
      title: "信仰的餘溫、賈瑪清真寺", 
      content: "前往鹿野苑靜心。最後一晚在德里舊城區賈瑪清真寺周邊露宿，體驗深夜依然沸騰的街道氣味。" 
    },
    { 
      day: "D6 (4/7)", 
      title: "文明的回歸、機場大洗澡", 
      content: "最後採買香料後回機場。在機場廁所進行徹底大洗澡，換上乾淨衣服返台。帶著全新的世界觀結束旅程。" 
    },
  ];

  const roles = [
    { name: "哨兵組 (3人)", task: "負責露宿時的警戒，保護行李安全。" },
    { name: "尋路人 (2人)", task: "沒網路的巷弄中帶路，尋找安全角落。" },
    { name: "外交官 (2人)", task: "應付警察、與小販殺價溝通。" },
    { name: "物資官 (2人)", task: "管理公共飲水、紙巾、酒精與藥物。" },
  ];

  return (
    <div className="space-y-16">
      <div className="relative h-[450px] rounded-[3rem] overflow-hidden flex items-center justify-center p-8">
        <div className="absolute inset-0 bg-slate-900">
           <img 
            src="https://images.unsplash.com/photo-1524492718561-e28a1995cdd8?q=80&w=2000&auto=format&fit=crop" 
            alt="India Challenge" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        <div className="relative z-10 text-center space-y-6">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="inline-block px-4 py-1 bg-amber-500 text-slate-900 rounded-full text-xs font-black tracking-widest uppercase mb-4 shadow-lg shadow-amber-500/30"
          >
            Extreme Survival Challenge
          </motion.div>
          <h2 className="text-4xl sm:text-7xl font-bold text-white tracking-tighter">印度：魂の衝擊</h2>
          <p className="text-amber-100 text-lg font-medium max-w-2xl mx-auto leading-relaxed">
            九人「極限露宿」六日全記錄：睡月台、睡地板、睡河邊、睡街角。
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-12">
        {/* Timeline */}
        <div className="lg:col-span-8 space-y-12">
          <div className="flex items-center justify-between">
            <h3 className="text-3xl font-bold text-slate-900">生存實踐日誌</h3>
            <div className="text-slate-400 text-sm font-mono">2026.04.02 - 04.07</div>
          </div>
          
          <div className="space-y-4">
            {dailyLogs.map((log, i) => (
              <div key={i} className="group relative pl-12 pb-12 last:pb-0">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200 group-last:bg-transparent"></div>
                <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-white border-4 border-amber-500 flex items-center justify-center text-[10px] font-black text-amber-600 shadow-sm transition-transform group-hover:scale-110">
                  {i+1}
                </div>
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm group-hover:shadow-xl group-hover:border-amber-100 transition-all">
                  <span className="text-amber-600 font-bold text-sm mb-1 block">{log.day}</span>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">{log.title}</h4>
                  <p className="text-slate-500 leading-relaxed">{log.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white shadow-2xl">
            <h3 className="text-xl font-bold mb-6 text-amber-400 flex items-center gap-2">
              <ShieldCheck size={20} />
              團隊工作分配
            </h3>
            <div className="space-y-6">
               {roles.map((role, i) => (
                 <div key={i} className="space-y-1">
                    <p className="font-bold text-slate-200">{role.name}</p>
                    <p className="text-slate-400 text-sm">{role.task}</p>
                 </div>
               ))}
            </div>
          </div>

          <div className="p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Compass size={20} className="text-brand-600" />
              預算分配 (單人)
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                 <span className="text-slate-500">國際機票</span>
                 <span className="font-mono font-bold">$32,000</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                 <span className="text-slate-500">交通 (火車/Tutu)</span>
                 <span className="font-mono font-bold">$1,500</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                 <span className="text-slate-500">伙食 (路邊/免費)</span>
                 <span className="font-mono font-bold">$1,500</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                 <span className="text-slate-500">住宿 (露宿)</span>
                 <span className="font-mono font-bold text-emerald-600">$0</span>
              </div>
              <div className="pt-4 flex justify-between items-center">
                 <span className="font-bold">總計</span>
                 <span className="text-2xl font-black text-brand-600 font-mono">NT$ 36,000</span>
              </div>
            </div>
          </div>

          <div className="p-8 bg-amber-500 rounded-[2.5rem] text-slate-900">
             <h3 className="font-bold text-lg mb-2">露宿保命要訣</h3>
             <ul className="text-sm space-y-2 opacity-90">
                <li>• 防盜鏈條鎖：包包與電線桿鎖。</li>
                <li>• 重磅塑膠布：牛糞地聖物。</li>
                <li>• 抗生素：腸胃生存必須。</li>
                <li>• 萬用頭巾：遮擋惡臭與風沙。</li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
