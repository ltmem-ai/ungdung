import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Timer, RotateCcw, CheckCircle2, XCircle, ArrowRight, Flag, Star } from 'lucide-react';
import { QUESTIONS, Question } from './constants';

export default function App() {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'finished'>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentQuestion = QUESTIONS[currentQuestionIndex];

  useEffect(() => {
    let timer: number;
    if (gameState === 'playing' && !isAnswered && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !isAnswered) {
      handleAnswer(-1); // Time out
    }
    return () => clearInterval(timer);
  }, [gameState, isAnswered, timeLeft]);

  const startGame = () => {
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setTimeLeft(15);
    setShowExplanation(false);
  };

  const handleAnswer = (optionIndex: number) => {
    if (isAnswered) return;
    
    setSelectedOption(optionIndex);
    setIsAnswered(true);
    
    if (optionIndex === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
    
    setTimeout(() => {
      setShowExplanation(true);
    }, 500);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setTimeLeft(15);
      setShowExplanation(false);
    } else {
      setGameState('finished');
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfcf8] flex items-center justify-center p-4 md:p-8 overflow-hidden relative">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-10">
        <Star className="absolute top-10 left-10 w-32 h-32 text-red-600 rotate-12" />
        <Flag className="absolute bottom-20 right-10 w-48 h-48 text-yellow-500 -rotate-12" />
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-red-100 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-yellow-100 rounded-full blur-3xl" />
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'start' && (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-2xl w-full text-center space-y-8 z-10"
          >
            <div className="space-y-4">
              <motion.h1 
                className="text-6xl md:text-8xl font-serif font-bold text-[#c2410c] leading-tight"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                HÀO KHÍ <br /> 30 THÁNG 4
              </motion.h1>
              <p className="text-xl text-stone-600 font-medium max-w-md mx-auto">
                Chào mừng bạn đến với trò chơi tiếp sức kiến thức lịch sử. Bạn đã sẵn sàng chinh phục 10 câu hỏi về ngày đại thắng?
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto">
              <div className="p-4 bg-white rounded-2xl shadow-sm border border-stone-100">
                <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                <span className="text-xs font-bold uppercase tracking-wider text-stone-400">10 Câu Hỏi</span>
              </div>
              <div className="p-4 bg-white rounded-2xl shadow-sm border border-stone-100">
                <Timer className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <span className="text-xs font-bold uppercase tracking-wider text-stone-400">15s / Câu</span>
              </div>
              <div className="p-4 bg-white rounded-2xl shadow-sm border border-stone-100">
                <Star className="w-8 h-8 text-red-500 mx-auto mb-2" />
                <span className="text-xs font-bold uppercase tracking-wider text-stone-400">1đ / Câu</span>
              </div>
            </div>

            <button 
              onClick={startGame}
              className="btn-primary text-xl px-12 py-4 group"
            >
              Bắt Đầu Tiếp Sức
              <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="max-w-3xl w-full z-10"
          >
            {/* Header / Progress */}
            <div className="flex justify-between items-end mb-8">
              <div className="space-y-1">
                <p className="text-sm font-bold text-stone-400 uppercase tracking-[0.2em]">
                  Câu hỏi {currentQuestionIndex + 1} / {QUESTIONS.length}
                </p>
                <div className="h-2 w-48 bg-stone-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-[#c2410c]"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex gap-6">
                <div className="text-right">
                  <p className="text-xs font-bold text-stone-400 uppercase">Điểm Số</p>
                  <p className="text-3xl font-serif font-bold text-[#c2410c]">{score}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-stone-400 uppercase">Thời Gian</p>
                  <p className={`text-3xl font-mono font-bold ${timeLeft <= 5 ? 'text-red-500 animate-pulse' : 'text-stone-700'}`}>
                    {timeLeft}s
                  </p>
                </div>
              </div>
            </div>

            {/* Question Card */}
            <div className="glass-card p-8 md:p-12 space-y-8 relative overflow-hidden">
              <h2 className="text-2xl md:text-3xl font-serif font-bold leading-snug">
                {currentQuestion.question}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((option, index) => {
                  let statusClass = '';
                  if (isAnswered) {
                    if (index === currentQuestion.correctAnswer) statusClass = 'correct';
                    else if (index === selectedOption) statusClass = 'incorrect';
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswer(index)}
                      disabled={isAnswered}
                      className={`option-btn ${statusClass} flex justify-between items-center group`}
                    >
                      <span>{option}</span>
                      {isAnswered && index === currentQuestion.correctAnswer && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      )}
                      {isAnswered && index === selectedOption && index !== currentQuestion.correctAnswer && (
                        <XCircle className="w-5 h-5 text-rose-500" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="pt-6 border-t border-stone-100"
                  >
                    <div className="bg-stone-50 p-4 rounded-2xl">
                      <p className="text-sm font-bold text-stone-400 uppercase mb-1">Giải thích</p>
                      <p className="text-stone-700 italic">{currentQuestion.explanation}</p>
                    </div>
                    <div className="mt-6 flex justify-end">
                      <button 
                        onClick={nextQuestion}
                        className="btn-primary flex items-center gap-2"
                      >
                        {currentQuestionIndex === QUESTIONS.length - 1 ? 'Xem Kết Quả' : 'Câu Tiếp Theo'}
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {gameState === 'finished' && (
          <motion.div
            key="finished"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full text-center space-y-8 z-10"
          >
            <div className="relative inline-block">
              <Trophy className="w-32 h-32 text-yellow-500 mx-auto drop-shadow-2xl" />
              <motion.div 
                className="absolute inset-0 bg-yellow-400/20 rounded-full blur-2xl -z-10"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </div>

            <div className="space-y-2">
              <h2 className="text-4xl font-serif font-bold text-stone-800">Hoàn Thành Tiếp Sức!</h2>
              <p className="text-stone-500">Bạn đã hoàn thành xuất sắc thử thách kiến thức 30/4.</p>
            </div>

            <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-stone-100">
              <p className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-2">Tổng Điểm Của Bạn</p>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-7xl font-serif font-bold text-[#c2410c]">{score}</span>
                <span className="text-2xl font-serif font-bold text-stone-300">/ {QUESTIONS.length}</span>
              </div>
              
              <div className="mt-6 pt-6 border-t border-stone-50">
                <p className="text-stone-600 font-medium">
                  {score === QUESTIONS.length ? 'Tuyệt vời! Bạn là một chuyên gia lịch sử!' : 
                   score >= 7 ? 'Rất tốt! Bạn có kiến thức lịch sử rất vững chắc.' :
                   score >= 5 ? 'Khá tốt! Hãy dành thêm thời gian tìm hiểu về lịch sử hào hùng nhé.' :
                   'Hãy cố gắng hơn ở lượt tiếp sức sau nhé!'}
                </p>
              </div>
            </div>

            <button 
              onClick={startGame}
              className="btn-primary flex items-center gap-2 mx-auto"
            >
              <RotateCcw className="w-5 h-5" />
              Chơi Lại Từ Đầu
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="absolute bottom-6 left-0 w-full text-center pointer-events-none opacity-30">
        <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-stone-400">
          Kỷ Niệm Ngày Giải Phóng Miền Nam 30/4
        </p>
      </div>
    </div>
  );
}
