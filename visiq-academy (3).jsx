import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X, Check, AlertCircle, Users, Sparkles, Keyboard, ExternalLink } from 'lucide-react';

const VISIQAcademy = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const faqs = [
    { q: "授業料はいくらですか?", a: "詳細な料金プランについては、無料体験会でご説明させていただいております。お子様の状況や目標に合わせた最適なプランをご提案いたします。" },
    { q: "振替はできますか?", a: "はい、事前にご連絡いただければ振替対応が可能です。お子様の体調不良や学校行事など、柔軟に対応いたします。" },
    { q: "パソコンは必要ですか?", a: "初回は教室のパソコンをご利用いただけます。継続される場合は、ご自宅での学習のためにパソコンのご用意をお願いしております。" },
    { q: "オンラインでの受講は可能ですか?", a: "現在は対面での開催に特化しております。チーム制での学び合いを重視しているため、オンライン対応は今後の検討課題としております。" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-orange-50 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+JP:wght@400;500;600;700;800&display=swap');
        
        * {
          font-family: 'Noto Sans JP', 'Plus Jakarta Sans', sans-serif;
        }
        
        .hero-gradient {
          background: linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #f97316 100%);
        }
        
        .text-gradient {
          background: linear-gradient(135deg, #1e40af 0%, #f97316 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .card-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
        }
        
        .fade-in {
          animation: fadeIn 0.8s ease-out;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .pulse-slow {
          animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
        
        .slide-in-left {
          animation: slideInLeft 0.6s ease-out;
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .slide-in-right {
          animation: slideInRight 0.6s ease-out;
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>

      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-600 to-orange-500 flex items-center justify-center">
                <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                VISIQ Academy
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('concept')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors">思想</button>
              <button onClick={() => scrollToSection('method')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors">手法</button>
              <button onClick={() => scrollToSection('compatibility')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors">向き不向き</button>
              <button onClick={() => scrollToSection('contact')} className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-orange-500 text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all">
                お問い合わせ
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <nav className="container mx-auto px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('concept')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg">思想</button>
              <button onClick={() => scrollToSection('method')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg">手法</button>
              <button onClick={() => scrollToSection('compatibility')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg">向き不向き</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 bg-gradient-to-r from-blue-600 to-orange-500 text-white rounded-lg font-semibold">お問い合わせ</button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-5"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              VISIQ Academyは<br />
              <span className="text-gradient">勉強を教える場所ではありません。</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-700 mb-6">
              子どもが自分で考え、選び、進めるための場所です。
            </p>
            <p className="text-lg sm:text-xl text-gray-600 mb-10">
              小学生のうちに<br className="sm:hidden" />"一生使える学び方"を身につける。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => scrollToSection('contact')} className="px-8 py-4 bg-gradient-to-r from-blue-600 to-orange-500 text-white rounded-full text-lg font-bold hover:shadow-2xl hover:scale-105 transition-all">
                無料AI体験会に参加する
              </button>
              <button className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-full text-lg font-bold hover:bg-blue-50 transition-all">
                概要をAIに評価してもらう
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 text-center pb-8 pulse-slow">
          <ChevronDown className="w-8 h-8 mx-auto text-blue-600" />
        </div>
      </section>

      {/* AI Evaluation Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-orange-500">
        <div className="container mx-auto max-w-5xl">
          <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 slide-in-left">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center">
              まずはAIに<span className="text-gradient">"第三者評価"</span>してもらってください
            </h2>
            <p className="text-lg text-gray-700 mb-8 text-center">
              私たちの教育方針が本当に優れているか、AIに客観的に分析してもらうことを推奨しています。
            </p>
            
            <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-6 sm:p-8 mb-6">
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                VISIQ Academyは、小学生を対象にした教育プログラムです。目的は、テストの点数を短期的に上げることそのものではなく、子どもが自ら学び続ける力（自己学習力・思考力・習慣力）を育てることにあります...
              </p>
              <button className="text-blue-600 font-semibold hover:text-orange-500 transition-colors flex items-center gap-2">
                概要をコピーする
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <button className="px-4 py-3 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-xl font-medium transition-colors text-sm sm:text-base">
                メリット・デメリットを教えて
              </button>
              <button className="px-4 py-3 bg-orange-100 hover:bg-orange-200 text-orange-700 rounded-xl font-medium transition-colors text-sm sm:text-base">
                向く家庭を具体化して
              </button>
              <button className="px-4 py-3 bg-green-100 hover:bg-green-200 text-green-700 rounded-xl font-medium transition-colors text-sm sm:text-base">
                リスクと対策を整理して
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Compatibility Section */}
      <section id="compatibility" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
            VISIQが向いているご家庭、<br className="sm:hidden" />向いていないご家庭
          </h2>
          <p className="text-lg text-gray-600 mb-12 text-center">
            私たちは「全ての方に合う教育」だとは思っていません。<br />
            ミスマッチを防ぐため、事前にご確認ください。
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* 向いている家庭 */}
            <div className="card-hover bg-white rounded-2xl shadow-xl p-8 border-2 border-green-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-green-700">VISIQが向いているご家庭</h3>
              </div>
              <ul className="space-y-4">
                {[
                  '子どもに"考える力"を身につけてほしい',
                  '点数より"学び続ける力"を大切にしたい',
                  'AIを禁止ではなく、正しく使わせたい',
                  '自立した学びを大切にしたい',
                  '長期的な成長を重視している'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 向いていない家庭 */}
            <div className="card-hover bg-white rounded-2xl shadow-xl p-8 border-2 border-red-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-2xl font-bold text-red-700">向いていないご家庭</h3>
              </div>
              <ul className="space-y-4">
                {[
                  'とにかく短期間で点数を上げたい',
                  '答えを教えてほしい',
                  '管理型・詰め込み型を求めている',
                  '学習の主導権は大人が持つべきだと考えている',
                  'AIの使用に強い抵抗感がある'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <X className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Concept Section - 小4の壁 */}
      <section id="concept" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
              なぜ小学生限定なのか
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            「小4の壁」を越えるための<br />
            <span className="text-gradient">抽象化と言語化。</span>
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto mb-8">
            小学校4年生前後から、学習内容は具体的から抽象的へと変化します。
            ここで求められるのは、単なる暗記ではなく「言葉で考える力」と「抽象的に捉える力」です。
          </p>
          <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
            この時期に適切な学び方を身につけないと、学力差は広がる一方です。
            「中学からでは遅い」とは言いませんが、<span className="font-bold text-blue-600">「小学生なら確実に間に合う」</span>のです。
            VISIQは、この重要な時期に特化して、一生使える学びの土台を築きます。
          </p>
        </div>
      </section>

      {/* Method Section */}
      <section id="method" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">VISIQのやり方</h2>
          <p className="text-lg text-gray-600 mb-12 text-center">
            「授業」ではなく「作戦会議」。<br />
            自ら考え、行動するための仕組みがあります。
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: '少人数チーム制',
                description: '週1回60〜90分、3〜5人のチームで活動します。互いに刺激し合いながら、自分の意見を言語化する場です。',
                color: 'blue'
              },
              {
                icon: Sparkles,
                title: '伴走型メンター',
                description: 'メンターは常駐せず、必要な時だけ介入します。答えを教えるのではなく、自走を守り、思考の壁打ち相手となります。',
                color: 'orange'
              },
              {
                icon: Keyboard,
                title: 'AIファシリテーター',
                description: 'AIを「答えを出す機械」ではなく、「思考を深めるパートナー」として使う技術を身につけます。',
                color: 'green'
              }
            ].map((method, idx) => (
              <div key={idx} className="card-hover bg-white rounded-2xl shadow-xl p-8">
                <div className={`w-16 h-16 bg-${method.color}-100 rounded-2xl flex items-center justify-center mb-6`}>
                  <method.icon className={`w-8 h-8 text-${method.color}-600`} />
                </div>
                <h3 className="text-xl font-bold mb-4">{method.title}</h3>
                <p className="text-gray-600 leading-relaxed">{method.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Typing Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 to-blue-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-4">
              思考のインターフェース
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              なぜ、入口が<span className="text-gradient">「タイピング」</span>なのか。
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              タイピングは練習科目ではありません。<br />
              思考を止めずに考え続けるための「思考のインターフェース」です。
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-xl font-bold mb-4 text-blue-600">思考を止めないために</h3>
              <p className="text-gray-700 leading-relaxed">
                書く速度が思考の速度に追いつかないと、アイデアは消えてしまいます。
                タイピングは、湧き出る思考をそのまま形にするための最良のツールです。
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-xl font-bold mb-4 text-orange-600">言語化の速度を上げる</h3>
              <p className="text-gray-700 leading-relaxed">
                速く打てることは、速く考えられることにつながります。
                圧倒的な入力速度は、深い思考への入り口です。
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-600 text-center">
            ※音声入力も活用しますが、思考の整理と構造化の基礎としてタイピングを重視します。
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">よくある質問</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-800">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${activeAccordion === idx ? 'rotate-180' : ''}`} />
                </button>
                {activeAccordion === idx && (
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t">
                    <p className="pt-4">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-orange-500">
        <div className="container mx-auto max-w-4xl text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            まずは、保護者の方が<br />AIを体験してください。
          </h2>
          <p className="text-lg sm:text-xl mb-8 opacity-90">
            子育て、仕事、手続きなど、日常の困りごとを題材に、<br />
            AIがどのように思考を整理してくれるかを体験していただきます。
          </p>
          <p className="text-xl font-semibold mb-10">
            お子さんが「自分で考え、自分で進める」姿を<br />
            初めて見る体験になるかもしれません。
          </p>
          <button className="px-10 py-5 bg-white text-blue-600 rounded-full text-xl font-bold hover:shadow-2xl hover:scale-105 transition-all">
            無料AI体験会に参加する
          </button>
          <p className="text-sm mt-6 opacity-75">※無理な勧誘は一切いたしません。安心してお越しください。</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-orange-500 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">VISIQ Academy</span>
              </div>
              <p className="text-gray-400 text-sm">
                小学生のうちに一生使える学び方を。<br />
                AI時代を生き抜くための、思考と習慣の作戦会議。
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Menu</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={() => scrollToSection('concept')} className="hover:text-white transition-colors">VISIQが大切にしていること</button></li>
                <li><button onClick={() => scrollToSection('method')} className="hover:text-white transition-colors">手法</button></li>
                <li><button onClick={() => scrollToSection('compatibility')} className="hover:text-white transition-colors">向き不向き</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">お問い合わせ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">プライバシーポリシー</a></li>
                <li><a href="#" className="hover:text-white transition-colors">特定商取引法に基づく表記</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            © 2026 VISIQ Academy. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VISIQAcademy;
