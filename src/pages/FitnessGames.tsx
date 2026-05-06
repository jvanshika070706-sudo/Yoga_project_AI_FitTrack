import React, { useState } from 'react';
import { Card, Button } from '../components/ui';
import { 
  Trophy, 
  Gamepad2, 
  Brain, 
  Zap, 
  Timer,
  ChevronRight,
  ArrowLeft,
  X,
  Target,
  Medal,
  Dumbbell
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const quizQuestions = [
  {
    question: "Which of these provides the most energy per gram?",
    options: ["Carbohydrates", "Proteins", "Fats", "Alcohol"],
    correct: 2,
    explanation: "Fats provide 9 calories per gram, while carbs and proteins provide 4."
  },
  {
    question: "What is the primary muscle group worked in a Bench Press?",
    options: ["Back", "Chest", "Legs", "Abs"],
    correct: 1,
    explanation: "The Bench Press is a compound exercise primarily targeting the Pectoralis Major."
  },
  {
    question: "How much sleep is recommended for optimal athletic recovery?",
    options: ["4-5 hours", "7-9 hours", "10-12 hours", "Whatever you can get"],
    correct: 1,
    explanation: "Most adults need 7-9 hours, though high-level athletes often benefit from more."
  },
  {
    question: "Which nutrient is essential for muscle tissue repair?",
    options: ["Vitamin C", "Glucose", "Protein", "Calcium"],
    correct: 2,
    explanation: "Amino acids in protein are the building blocks of muscle tissue."
  }
];

export const FitnessGames = () => {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [gameState, setGameState] = useState<any>({
    score: 0,
    questionIdx: 0,
    finished: false,
    selectedOption: null,
    showAnswer: false,
    // For Memory
    cards: [],
    flipped: [],
    matched: [],
    // For Crusher
    items: [],
    basketPos: 50,
  });

  const startQuiz = () => {
    setActiveGame('quiz');
    setGameState({ score: 0, questionIdx: 0, finished: false, selectedOption: null, showAnswer: false });
  };

  const startMemory = () => {
    const items = ['🥩', '🥦', '🍎', '🥜', '🥛', '🍞'];
    const deck = [...items, ...items]
      .sort(() => Math.random() - 0.5)
      .map((icon, id) => ({ id, icon }));
    setActiveGame('memory');
    setGameState({ cards: deck, flipped: [], matched: [], score: 0, finished: false });
  };

  const [crusherInterval, setCrusherInterval] = useState<any>(null);

  const startCrusher = () => {
    setActiveGame('crusher');
    setGameState({ items: [], basketPos: 50, score: 0, finished: false, timeLeft: 30 });
    
    const interval = setInterval(() => {
      setGameState((prev: any) => {
        if (prev.timeLeft <= 0) {
          clearInterval(interval);
          return { ...prev, finished: true };
        }

        const newItems = [...prev.items];
        if (Math.random() > 0.8) {
          newItems.push({
            id: Math.random(),
            x: Math.random() * 90 + 5,
            y: 0,
            type: Math.random() > 0.3 ? 'good' : 'bad',
            icon: Math.random() > 0.3 ? ['🍎', '🥦', '🍗'][Math.floor(Math.random() * 3)] : '🍩'
          });
        }

        const filteredItems = newItems.map(item => ({ ...item, y: item.y + 5 }))
          .filter(item => {
            if (item.y > 90) {
              if (Math.abs(item.x - prev.basketPos) < 15) {
                prev.score += item.type === 'good' ? 10 : -20;
              }
              return false;
            }
            return true;
          });

        return { ...prev, items: filteredItems, timeLeft: prev.timeLeft - 0.1 };
      });
    }, 100);
    setCrusherInterval(interval);
  };

  const handleCardClick = (id: number) => {
    if (gameState.flipped.length === 2 || gameState.matched.includes(id) || gameState.flipped.includes(id)) return;

    const newFlipped = [...gameState.flipped, id];
    setGameState({ ...gameState, flipped: newFlipped });

    if (newFlipped.length === 2) {
      const [firstId, secondId] = newFlipped;
      if (gameState.cards[firstId].icon === gameState.cards[secondId].icon) {
        setGameState((prev: any) => {
          const newMatched = [...prev.matched, firstId, secondId];
          const finished = newMatched.length === prev.cards.length;
          return { ...prev, matched: newMatched, flipped: [], score: prev.score + 50, finished };
        });
      } else {
        setTimeout(() => setGameState((prev: any) => ({ ...prev, flipped: [] })), 1000);
      }
    }
  };

  const handleOptionClick = (idx: number) => {
    if (gameState.showAnswer) return;
    
    const isCorrect = idx === quizQuestions[gameState.questionIdx].correct;
    setGameState({
      ...gameState,
      selectedOption: idx,
      showAnswer: true,
      score: isCorrect ? gameState.score + 1 : gameState.score
    });
  };

  const nextQuestion = () => {
    if (gameState.questionIdx + 1 < quizQuestions.length) {
      setGameState({
        ...gameState,
        questionIdx: gameState.questionIdx + 1,
        selectedOption: null,
        showAnswer: false
      });
    } else {
      setGameState({ ...gameState, finished: true });
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Health Arcade</h1>
          <p className="text-slate-500 mt-1">Gamified fitness challenges and cognitive health boosters</p>
        </div>
      </div>

      {!activeGame && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           <GameCard 
             title="Macro Trivia" 
             desc="Test your knowledge on nutrition and exercise science." 
             icon={<Brain className="w-8 h-8" />}
             color="emerald"
             onClick={startQuiz}
           />
           <GameCard 
             title="Calorie Crusher" 
             desc="Catch healthy items while avoiding junk food!" 
             icon={<Zap className="w-8 h-8" />}
             color="blue"
             onClick={startCrusher}
           />
           <GameCard 
             title="Macro Memory" 
             desc="Match food items with their primary macro component." 
             icon={<Target className="w-8 h-8" />}
             color="indigo"
             onClick={startMemory}
           />
        </div>
      )}

      <AnimatePresence>
        {activeGame === 'memory' && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-xl mx-auto">
             <Card className="p-8 rounded-[2.5rem] bg-indigo-600 text-white relative overflow-hidden">
                <button onClick={() => setActiveGame(null)} className="absolute top-6 right-6 p-2 bg-white/10 rounded-full"><X className="w-5 h-5" /></button>
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold italic">Macro Memory</h2>
                  <p className="text-indigo-200 text-sm">Match the icons to win!</p>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {gameState.cards.map((card: any, idx: number) => {
                    const isFlipped = gameState.flipped.includes(idx) || gameState.matched.includes(idx);
                    return (
                      <button
                        key={idx}
                        onClick={() => handleCardClick(idx)}
                        className={cn(
                          "aspect-square rounded-2xl flex items-center justify-center text-3xl transition-all duration-300 transform",
                          isFlipped ? "bg-white rotate-0" : "bg-indigo-500 rotate-180 border-2 border-indigo-400"
                        )}
                      >
                        {isFlipped ? card.icon : '?'}
                      </button>
                    );
                  })}
                </div>

                {gameState.finished && (
                  <div className="mt-8 text-center bg-white/10 p-6 rounded-2xl backdrop-blur-md">
                     <Trophy className="w-10 h-10 text-amber-400 mx-auto mb-2" />
                     <h3 className="text-xl font-bold">Great Memory!</h3>
                     <Button className="mt-4 bg-white text-indigo-600 hover:bg-slate-100" onClick={startMemory}>Play Again</Button>
                  </div>
                )}
             </Card>
          </motion.div>
        )}

        {activeGame === 'crusher' && (
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="max-w-md mx-auto">
             <Card className="p-6 rounded-[2.5rem] bg-slate-900 border-none relative h-[500px] flex flex-col">
                <button onClick={() => { clearInterval(crusherInterval); setActiveGame(null); }} className="absolute top-6 right-6 p-2 bg-white/10 rounded-full z-20"><X className="w-5 h-5 text-white" /></button>
                
                <div className="flex justify-between items-center text-white mb-4 z-10 px-4">
                   <div className="flex items-center gap-2">
                     <Zap className="w-4 h-4 text-blue-400" />
                     <span className="font-bold">{gameState.score}</span>
                   </div>
                   <div className="font-mono text-xl">{Math.ceil(gameState.timeLeft)}s</div>
                </div>

                <div className="flex-1 relative bg-slate-800 rounded-3xl overflow-hidden shadow-inner">
                   {gameState.items.map((item: any) => (
                     <div 
                       key={item.id}
                       className="absolute text-3xl transition-all"
                       style={{ left: `${item.x}%`, top: `${item.y}%` }}
                     >
                       {item.icon}
                     </div>
                   ))}

                   <div 
                     className="absolute bottom-4 h-12 w-24 bg-blue-500 rounded-full border-t-4 border-blue-400 shadow-xl transition-all flex items-center justify-center text-white font-bold"
                     style={{ left: `${gameState.basketPos}%`, transform: 'translateX(-50%)' }}
                   >
                     BASKET
                   </div>

                   <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none" />
                </div>

                <div className="px-4 py-6">
                  <input 
                    type="range" 
                    min="10" 
                    max="90" 
                    value={gameState.basketPos} 
                    onChange={(e) => setGameState({ ...gameState, basketPos: parseInt(e.target.value) })}
                    className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>

                {gameState.finished && (
                  <div className="absolute inset-0 bg-slate-900/90 flex flex-col items-center justify-center p-8 z-30 backdrop-blur-md rounded-[2.5rem]">
                     <Medal className="w-16 h-16 text-blue-400 mb-4" />
                     <h2 className="text-3xl font-bold text-white mb-2">Game Over</h2>
                     <p className="text-blue-300 mb-8">Score: {gameState.score}</p>
                     <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl py-6 font-bold" onClick={startCrusher}>Restart</Button>
                  </div>
                )}
             </Card>
          </motion.div>
        )}

        {activeGame === 'quiz' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="p-10 rounded-3xl shadow-2xl relative overflow-hidden bg-white">
              <button 
                onClick={() => setActiveGame(null)}
                className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>

              {!gameState.finished ? (
                <div className="space-y-8">
                   <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <span>Question {gameState.questionIdx + 1} / {quizQuestions.length}</span>
                      <span className="text-emerald-600">Score: {gameState.score}</span>
                   </div>

                   <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500 transition-all duration-500" 
                        style={{ width: `${((gameState.questionIdx + 1) / quizQuestions.length) * 100}%` }}
                      ></div>
                   </div>

                   <h2 className="text-2xl font-bold text-slate-900 leading-tight">
                     {quizQuestions[gameState.questionIdx].question}
                   </h2>

                   <div className="grid grid-cols-1 gap-3">
                      {quizQuestions[gameState.questionIdx].options.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleOptionClick(idx)}
                          className={cn(
                            "p-5 text-left rounded-2xl border-2 transition-all font-semibold text-sm",
                            gameState.showAnswer
                              ? idx === quizQuestions[gameState.questionIdx].correct
                                ? "bg-emerald-50 border-emerald-500 text-emerald-700"
                                : idx === gameState.selectedOption
                                  ? "bg-red-50 border-red-500 text-red-700"
                                  : "bg-white border-slate-100 text-slate-400"
                              : "bg-white border-slate-100 hover:border-emerald-200 text-slate-700"
                          )}
                        >
                          {opt}
                        </button>
                      ))}
                   </div>

                   {gameState.showAnswer && (
                     <motion.div 
                       initial={{ opacity: 0, height: 0 }}
                       animate={{ opacity: 1, height: 'auto' }}
                       className="bg-slate-50 p-6 rounded-2xl border border-slate-100"
                     >
                       <p className="text-xs font-medium text-slate-600 leading-relaxed italic">
                         <strong>Expert Insight:</strong> {quizQuestions[gameState.questionIdx].explanation}
                       </p>
                       <Button className="w-full mt-6 bg-slate-900 text-white rounded-xl" onClick={nextQuestion}>
                          Next Question <ChevronRight className="w-4 h-4" />
                       </Button>
                     </motion.div>
                   )}
                </div>
              ) : (
                <div className="text-center py-8">
                   <div className="w-24 h-24 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                      <Medal className="w-12 h-12" />
                   </div>
                   <h2 className="text-3xl font-bold mb-2">Quiz Complete!</h2>
                   <p className="text-slate-500 mb-8 font-medium">You scored {gameState.score} out of {quizQuestions.length}</p>
                   
                   <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 mb-8">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Knowledge is power in the pursuit of fitness. Keep tracking and keep learning!
                      </p>
                   </div>

                   <div className="flex gap-4">
                      <Button variant="outline" className="flex-1 rounded-2xl py-6 font-bold" onClick={() => setActiveGame(null)}>
                        Exit Game
                      </Button>
                      <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700 rounded-2xl py-6 font-bold" onClick={startQuiz}>
                        Play Again
                      </Button>
                   </div>
                </div>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const GameCard = ({ title, desc, icon, color, onClick, disabled }: any) => {
  const colors: any = {
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100 hover:border-emerald-300",
    blue: "bg-blue-50 text-blue-600 border-blue-100 hover:border-blue-300",
    indigo: "bg-indigo-50 text-indigo-600 border-indigo-100 hover:border-indigo-300",
  };

  return (
    <Card 
      onClick={!disabled ? onClick : undefined}
      className={cn(
        "p-10 rounded-3xl shadow-sm border-2 text-center transition-all group",
        disabled ? "opacity-50 grayscale cursor-not-allowed border-slate-100" : colors[color],
        !disabled && "cursor-pointer hover:shadow-xl hover:-translate-y-1"
      )}
    >
      <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-sm group-hover:scale-110 transition-transform">
         {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
      <p className="text-sm font-medium text-slate-500 leading-relaxed mb-8">{desc}</p>
      {!disabled && (
        <span className="text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
          Start Game <ChevronRight className="w-4 h-4" />
        </span>
      )}
    </Card>
  );
};
