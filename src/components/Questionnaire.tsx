import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, RefreshCcw, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const questions = [
  {
    id: 1,
    question: "What is the primary goal of your renovation?",
    options: [
      { id: 'value', label: "Increase Property Value", icon: "📈" },
      { id: 'comfort', label: "Personal Comfort & Joy", icon: "🏡" },
      { id: 'space', label: "Maximize Usable Space", icon: "📐" }
    ]
  },
  {
    id: 2,
    question: "Which aesthetic resonates with you?",
    options: [
      { id: 'min', label: "Ultra Minimalist", icon: "⬜" },
      { id: 'ind', label: "Warm Industrial", icon: "🏭" },
      { id: 'cla', label: "Modern Classic", icon: "🏛️" }
    ]
  },
  {
    id: 3,
    question: "What is your biggest concern?",
    options: [
      { id: 'budget', label: "Staying on Budget", icon: "💰" },
      { id: 'time', label: "Timeline Overruns", icon: "⏱️" },
      { id: 'quality', label: "Workmanship Quality", icon: "🔨" }
    ]
  }
];

const Questionnaire: React.FC = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const handleOptionClick = (optionId: string) => {
    setAnswers(prev => ({ ...prev, [currentQ]: optionId }));
    
    if (currentQ < questions.length - 1) {
      setTimeout(() => setCurrentQ(prev => prev + 1), 250);
    } else {
      setTimeout(() => setIsCompleted(true), 250);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentQ(0);
    setIsCompleted(false);
  };

  const getResult = () => {
    // Simple logic for demo purposes
    const style = answers[1];
    if (style === 'min') return "The Alpine Zen Package";
    if (style === 'ind') return "The Urban Foundry Package";
    return "The Heritage Modern Package";
  };

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200 relative overflow-hidden">
        {/* Background Gradients - Subtle Light Mode */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-100/40 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-orange-100/40 blur-[120px] rounded-full" />
        </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 bg-white/50 backdrop-blur-sm mb-6">
                <Sparkles className="w-3 h-3 text-blue-500" />
                <span className="text-[10px] uppercase tracking-widest font-semibold text-slate-500">Style Finder</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-slate-900 mb-4">
                Not sure where to start?
            </h2>
            <p className="text-slate-500 max-w-lg mx-auto leading-relaxed">
                Take our 30-second assessment to find the perfect architectural approach for your property.
            </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 min-h-[400px] flex flex-col justify-center items-center shadow-xl shadow-slate-200/50">
          <AnimatePresence mode="wait">
            {!isCompleted ? (
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-2xl"
              >
                <div className="mb-8 flex justify-between items-end border-b border-slate-100 pb-4">
                    <h3 className="text-2xl font-medium text-slate-900">{questions[currentQ].question}</h3>
                    <span className="text-xs font-mono text-slate-400">0{currentQ + 1} / 0{questions.length}</span>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {questions[currentQ].options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleOptionClick(option.id)}
                      className={`group relative flex flex-col items-center justify-center p-6 rounded-2xl border transition-all text-center
                        ${answers[currentQ] === option.id 
                          ? 'bg-blue-50 border-blue-500 shadow-inner' 
                          : 'bg-slate-50 border-slate-100 hover:border-slate-300 hover:bg-slate-100 hover:shadow-sm'
                        }`}
                    >
                      <span className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">{option.icon}</span>
                      <span className={`font-medium transition-colors ${
                        answers[currentQ] === option.id ? 'text-blue-700' : 'text-slate-700 group-hover:text-slate-900'
                      }`}>
                        {option.label}
                      </span>
                      {answers[currentQ] === option.id && (
                        <div className="absolute top-3 right-3 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center w-full max-w-lg"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-2">Analysis Complete</h3>
                <p className="text-slate-500 mb-8">Based on your preferences, we recommend:</p>
                
                <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl mb-8 w-full">
                    <h4 className="text-xl font-semibold text-slate-900 mb-2">{getResult()}</h4>
                    <p className="text-sm text-slate-500">Optimized for value and aesthetic longevity.</p>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button 
                      onClick={resetQuiz} 
                      className="flex items-center justify-center gap-2 text-slate-500 hover:text-slate-900 transition-colors text-sm px-4 py-3"
                    >
                        <RefreshCcw className="w-4 h-4" /> Retake
                    </button>
                    <Link 
                      to="/services" 
                      className="bg-slate-900 text-white px-8 py-3 rounded-full font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10"
                    >
                        View Details <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Questionnaire;