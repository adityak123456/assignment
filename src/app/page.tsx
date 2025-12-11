"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";

// --- ANIMATION VARIANTS ---
const fadeIn = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, x: -10, transition: { duration: 0.2 } }
};

// --- DATA ---
const questions = [
  {
    id: 1,
    question: "What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
    correctAnswer: "Meow-Meow" 
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter"],
    correctAnswer: "Mars"
  },
  {
    id: 3,
    question: "What is 2 + 2?",
    options: ["3", "4", "5"],
    correctAnswer: "4"
  },
  {
    id: 4,
    question: "Capital of France?",
    options: ["London", "Berlin", "Paris"],
    correctAnswer: "Paris"
  }
];

export default function QuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Score Counting Animation
  let springValue = useSpring(0, { duration: 2000, bounce: 0 });
  let displayScore = useTransform(springValue, (value) => Math.round(value));

  useEffect(() => {
    if (showResult) {
      const finalPercentage = Math.round((score / questions.length) * 100);
      springValue.set(finalPercentage);
    }
  }, [showResult, score, springValue]);

  const handleNext = () => {
    if (selectedAnswer === questions[currentStep].correctAnswer) {
      setScore((prev) => prev + 1);
    }

    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
      setSelectedAnswer(null); 
    } else {
      setShowResult(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      setSelectedAnswer(null);
    }
  };

  const restartQuiz = () => {
    setCurrentStep(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    springValue.set(0); 
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EAF4FC] to-[#DCEEFB] flex items-center justify-center p-4 font-sans relative overflow-hidden">
      
      {/* Background Decorative Blurs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
      </div>

      {/* Main White Card Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-[900px] bg-white rounded-[40px] shadow-soft p-8 md:p-12 min-h-[600px] flex flex-col items-center justify-center z-10"
      >

        <AnimatePresence mode="wait">
        {showResult ? (
          // ==================== RESULT SCREEN (Matches Screenshot 24) ====================
          <motion.div 
            key="result"
            variants={fadeIn}
            initial="hidden" animate="visible" exit="exit"
            className="text-center flex flex-col items-center w-full max-w-lg"
          >
            {/* Small Label */}
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">
              Keep Learning!
            </p>

            {/* Serif Title */}
            <h2 className="text-5xl font-serif font-bold italic text-brand-dark mb-8">
              Your Final score is
            </h2>

            {/* Big Score Number */}
            <div className="relative mb-12">
              <span className="text-[8rem] font-serif font-bold text-brand-dark flex items-start leading-none">
                <motion.span>{displayScore}</motion.span>
                <span className="text-5xl mt-4">%</span>
              </span>
            </div>

            {/* Start Again Button */}
            <button
              onClick={restartQuiz}
              className="px-8 py-3 rounded-xl bg-brand-light text-brand-dark font-bold hover:bg-brand-accent transition-colors shadow-sm"
            >
              Start Again
            </button>
          </motion.div>

        ) : (
          // ==================== QUIZ SCREEN (Matches Screenshot 23/25) ====================
          <motion.div key="quiz" className="w-full flex flex-col h-full items-center">
            
            {/* Header Section */}
            <div className="text-center space-y-4 mb-8">
              <h1 className="text-5xl md:text-6xl font-serif font-bold italic text-brand-dark">
                Test Your Knowledge
              </h1>
              <div className="inline-block bg-white px-4 py-1">
                 <p className="text-xs font-medium text-gray-500">
                   Answer all questions to see your results
                 </p>
              </div>
            </div>

            {/* Segmented Progress Bar */}
            <div className="w-full max-w-2xl flex gap-3 mb-10 px-4">
              {questions.map((_, index) => (
                <div key={index} className="h-1.5 flex-1 rounded-full bg-gray-100 overflow-hidden">
                  {index <= currentStep && (
                    <motion.div
                      layoutId="progress"
                      className="w-full h-full bg-brand-dark"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Question Container */}
            <motion.div 
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl space-y-4"
            >
              {/* Question Box (Light Blue Background) */}
              <div className="bg-brand-light rounded-xl py-8 px-8 text-center mb-6">
                <h2 className="text-lg font-bold text-brand-dark">
                  {questions[currentStep].id}. {questions[currentStep].question}
                </h2>
              </div>

              {/* Options Vertical Stack */}
              <div className="space-y-3">
                {questions[currentStep].options.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSelectedAnswer(option)}
                    className={`w-full py-5 rounded-xl border font-bold text-brand-dark transition-all duration-200 shadow-sm
                      ${
                        selectedAnswer === option
                          ? "bg-brand-light border-brand-dark/30 shadow-inner"
                          : "bg-white border-transparent hover:bg-brand-light/50 hover:border-brand-light"
                      }
                    `}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Navigation Arrows (Bottom Right) */}
            <div className="w-full max-w-2xl flex justify-end gap-3 mt-8 px-2">
               <button 
                 onClick={handlePrev}
                 disabled={currentStep === 0}
                 className="w-10 h-10 flex items-center justify-center rounded-lg bg-brand-light/40 text-brand-dark hover:bg-brand-light disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
               >
                 <ArrowLeft size={18} />
               </button>
               <button 
                 onClick={handleNext}
                 disabled={!selectedAnswer}
                 className="w-10 h-10 flex items-center justify-center rounded-lg bg-brand-light text-brand-dark hover:bg-brand-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
               >
                 <ArrowRight size={18} />
               </button>
            </div>

            {/* "Best of Luck" & Paw Decoration (Bottom Left) */}
            <div className="absolute bottom-10 left-10 hidden lg:block animate-float pointer-events-none">
                <div className="relative">
                  {/* Speech Bubble */}
                  <div className="absolute -top-20 -right-12 bg-white border border-gray-100 px-5 py-3 rounded-2xl shadow-sm transform -rotate-6">
                    <span className="font-handwriting font-bold text-brand-dark text-lg" style={{ fontFamily: 'cursive' }}>Best of Luck!</span>
                    {/* Tail */}
                    <div className="absolute bottom-[-8px] left-6 w-4 h-4 bg-white border-r border-b border-gray-100 transform rotate-45"></div>
                  </div>

                  {/* Paw Image */}
                  <div className="transform -rotate-12 filter drop-shadow-lg opacity-90">
                     <Image 
                       src="/paw.gif"  // Ensure paw.gif is in /public
                       alt="Cat Paw" 
                       width={130} 
                       height={130}
                       unoptimized
                     />
                  </div>
                </div>
            </div>

          </motion.div>
        )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}