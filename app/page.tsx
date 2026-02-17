'use client';

import { useState } from 'react';

type ExamBoard = 'GL' | 'CEM' | 'ISEB' | null;
type Subject = 'maths' | 'english' | 'verbal' | 'non-verbal' | null;

interface Question {
  type: string;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
  examTip: string;
}

const questionBankByExam = {
  GL: {
    maths: [
      {
        type: "GL Maths - Number Sequences",
        question: "Find the next number in the sequence:\n\n3, 7, 15, 31, ?",
        options: ["47", "55", "63", "71", "79"],
        answer: "63",
        explanation: "Each number is doubled and 1 is added: 3×2+1=7, 7×2+1=15, 15×2+1=31, 31×2+1=63",
        examTip: "GL Assessment loves doubling patterns. Always check if multiply by 2, then add/subtract a constant."
      },
      {
        type: "GL Maths - Problem Solving",
        question: "A box contains 48 chocolates. Sarah eats 1/4 of them. How many chocolates are left?",
        options: ["12", "24", "36", "40", "44"],
        answer: "36",
        explanation: "1/4 of 48 = 12 chocolates eaten. 48 - 12 = 36 chocolates left",
        examTip: "GL maths papers test fraction knowledge combined with subtraction. Show your working!"
      },
      {
        type: "GL Maths - Percentages",
        question: "A shop has a sale with 20% off all items. A jacket originally costs £60. What is the sale price?",
        options: ["£40", "£45", "£48", "£50", "£52"],
        answer: "£48",
        explanation: "20% of £60 = £12. Sale price = £60 - £12 = £48",
        examTip: "GL frequently tests percentage discounts. Method: Find the % amount, then subtract from original."
      }
    ],
    english: [
      {
        type: "GL English - Comprehension",
        question: "Read: 'The ancient oak tree towered majestically above the meadow, its gnarled branches reaching skyward.'\n\nWhat does 'gnarled' most likely mean?",
        options: ["Smooth", "Twisted and knotted", "Colourful", "Straight", "Young"],
        answer: "Twisted and knotted",
        explanation: "Gnarled describes something twisted and rough, often used for old tree branches",
        examTip: "GL comprehension tests vocabulary in context. Use surrounding words as clues."
      },
      {
        type: "GL English - Grammar",
        question: "Which sentence uses the correct punctuation?",
        options: [
          "Its a beautiful day, isn't it.",
          "It's a beautiful day, isn't it?",
          "Its a beautiful day isnt it?",
          "It's a beautiful day isnt it.",
          "Its' a beautiful day, isn't it?"
        ],
        answer: "It's a beautiful day, isn't it?",
        explanation: "It's (it is) needs apostrophe, question needs question mark, and isn't needs apostrophe",
        examTip: "GL tests apostrophes heavily. Remember: it's = it is, its = belonging to it"
      }
    ],
    verbal: [
      {
        type: "GL Verbal - Codes",
        question: "If the code for SEND is TFOE, what is the code for HELP?",
        options: ["IFMQ", "GDKO", "HFMP", "GELO", "IFMP"],
        answer: "IFMQ",
        explanation: "Each letter moves forward 1 place in alphabet: H→I, E→F, L→M, P→Q",
        examTip: "GL codes usually involve shifting letters. Check if it's +1, +2, or another pattern."
      },
      {
        type: "GL Verbal - Analogies",
        question: "Complete the analogy:\n\nHand is to Glove as Foot is to ?",
        options: ["Leg", "Toe", "Sock", "Shoe", "Ankle"],
        answer: "Sock",
        explanation: "A glove covers a hand, and a sock covers a foot",
        examTip: "GL analogies test relationships. Both items must have the same relationship."
      }
    ],
    'non-verbal': [
      {
        type: "GL Non-Verbal - Shape Sequences",
        question: "Look at this pattern: ○ □ △ ○ □ ?\n\nWhat comes next?",
        options: ["○", "□", "△", "◇", "☆"],
        answer: "△",
        explanation: "The pattern repeats: circle, square, triangle",
        examTip: "GL non-verbal tests repeating sequences. Look for patterns that cycle."
      }
    ]
  },
  CEM: {
    maths: [
      {
        type: "CEM Maths - Mixed Operations",
        question: "Calculate: (12 + 8) × 5 - 15 = ?",
        options: ["85", "95", "100", "105", "115"],
        answer: "85",
        explanation: "Follow BIDMAS: (12+8)=20, 20×5=100, 100-15=85",
        examTip: "CEM loves BIDMAS questions. Always do brackets first!"
      }
    ],
    english: [
      {
        type: "CEM English - Vocabulary",
        question: "Choose the word that best completes:\n\nThe detective made a _____ observation.",
        options: ["boring", "keen", "slow", "loud", "happy"],
        answer: "keen",
        explanation: "Keen means sharp/perceptive",
        examTip: "CEM uses CLOZE tests. Read the whole sentence first."
      }
    ],
    verbal: [
      {
        type: "CEM Verbal - Synonyms",
        question: "Which word is closest in meaning to ANCIENT?",
        options: ["Modern", "Very old", "Beautiful", "Tall", "Famous"],
        answer: "Very old",
        explanation: "Ancient means very old",
        examTip: "CEM tests vocabulary in context."
      }
    ],
    'non-verbal': [
      {
        type: "CEM Non-Verbal - Patterns",
        question: "If ■ = 4 and ● = 7, what does ■■● equal?",
        options: ["11", "15", "18", "22", "28"],
        answer: "15",
        explanation: "4 + 4 + 7 = 15",
        examTip: "CEM combines shapes with numbers."
      }
    ]
  },
  ISEB: {
    maths: [
      {
        type: "ISEB Maths - Arithmetic",
        question: "What is 347 + 568?",
        options: ["815", "905", "915", "925", "1015"],
        answer: "915",
        explanation: "347 + 568 = 915",
        examTip: "ISEB has strict time limits. Practice mental arithmetic!"
      }
    ],
    english: [
      {
        type: "ISEB English - Spelling",
        question: "Which word is spelled correctly?",
        options: ["Definately", "Definitely", "Definatly", "Defenitely", "Definetely"],
        answer: "Definitely",
        explanation: "Definitely is spelled with 'finite' in the middle",
        examTip: "ISEB tests commonly misspelled words."
      }
    ],
    verbal: [
      {
        type: "ISEB Verbal - Word Pairs",
        question: "Find similar meanings:\n\nA) Happy/Sad  B) Big/Large  C) Hot/Cold",
        options: ["A", "B", "C", "None"],
        answer: "B",
        explanation: "Big and Large are synonyms",
        examTip: "ISEB is adaptive - gets harder as you succeed!"
      }
    ],
    'non-verbal': [
      {
        type: "ISEB Non-Verbal - Grids",
        question: "A 3×3 grid has circles at (1,1), (2,2), (3,3). This is a:",
        options: ["Row pattern", "Column pattern", "Diagonal pattern", "Random", "Checkerboard"],
        answer: "Diagonal pattern",
        explanation: "(1,1), (2,2), (3,3) form a diagonal",
        examTip: "ISEB tests pattern recognition in grids."
      }
    ]
  }
};

export default function Home() {
  const [step, setStep] = useState<'board' | 'subject' | 'quiz'>('board');
  const [examBoard, setExamBoard] = useState<ExamBoard>(null);
  const [subject, setSubject] = useState<Subject>(null);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [questionCount, setQuestionCount] = useState(0);

  const handleBoardSelect = (board: ExamBoard) => {
    setExamBoard(board);
    setStep('subject');
  };

  const handleSubjectSelect = (subj: Subject) => {
    setSubject(subj);
    generateQuestion(examBoard!, subj);
    setStep('quiz');
  };

  const generateQuestion = (board: ExamBoard, subj: Subject) => {
    if (!board || !subj) return;
    const questions = questionBankByExam[board][subj];
    if (questions && questions.length > 0) {
      const randomQ = questions[Math.floor(Math.random() * questions.length)];
      setCurrentQuestion(randomQ);
      setShowAnswer(false);
      setQuestionCount(prev => prev + 1);
    }
  };

  const startOver = () => {
    setStep('board');
    setExamBoard(null);
    setSubject(null);
    setCurrentQuestion(null);
    setShowAnswer(false);
    setQuestionCount(0);
  };

  const getSubjectsForBoard = () => [
    { key: 'maths' as Subject, label: 'Mathematics', icon: '🔢', description: 'Numbers, problem-solving & arithmetic' },
    { key: 'english' as Subject, label: 'English', icon: '📖', description: 'Comprehension, grammar & spelling' },
    { key: 'verbal' as Subject, label: 'Verbal Reasoning', icon: '🧩', description: 'Word puzzles, codes & logic' },
    { key: 'non-verbal' as Subject, label: 'Non-Verbal Reasoning', icon: '🔷', description: 'Shapes, patterns & sequences' },
  ];

  if (step === 'board') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center text-white mb-16 pt-12">
            <h1 className="text-6xl font-bold mb-4 drop-shadow-2xl">🎓 11+ Exam Prep</h1>
            <p className="text-2xl mb-2">Free Practice Questions</p>
            <p className="text-lg opacity-90">Choose your exam board to begin</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <ExamBoardCard title="GL Assessment" description="Most common for grammar schools" schools="Kent, Bucks, Birmingham & more" icon="📋" color="from-blue-500 to-blue-700" onClick={() => handleBoardSelect('GL')} />
            <ExamBoardCard title="CEM (Durham)" description="Alternative grammar format" schools="Some grammars & independents" icon="🎯" color="from-purple-500 to-purple-700" onClick={() => handleBoardSelect('CEM')} />
            <ExamBoardCard title="ISEB Pre-Test" description="Independent school entrance" schools="Top independent schools" icon="🏫" color="from-pink-500 to-pink-700" onClick={() => handleBoardSelect('ISEB')} />
          </div>
        </div>
      </div>
    );
  }

  if (step === 'subject') {
    const subjects = getSubjectsForBoard();
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-6">
        <div className="max-w-6xl mx-auto">
          <button onClick={startOver} className="text-white mb-8 flex items-center gap-2 hover:underline">← Back</button>
          <div className="text-center text-white mb-12">
            <h1 className="text-5xl font-bold mb-4">{examBoard} Assessment</h1>
            <p className="text-xl">Choose a subject to practice</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {subjects.map((subj) => (
              <SubjectCard key={subj.key} title={subj.label} icon={subj.icon} description={subj.description} onClick={() => handleSubjectSelect(subj.key)} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <button onClick={startOver} className="text-white flex items-center gap-2 hover:underline">← Start Over</button>
          <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-full text-white font-semibold">Question #{questionCount}</div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-10">
          {currentQuestion && (
            <>
              <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-bold text-lg">{currentQuestion.type}</span>
                <span className="text-gray-500 font-medium">{examBoard} • {subject?.toUpperCase()}</span>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-2xl mb-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Question:</h3>
                <p className="text-xl text-gray-700 whitespace-pre-line leading-relaxed">{currentQuestion.question}</p>
                <div className="mt-6 space-y-3">
                  {currentQuestion.options.map((option, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-xl border-2 border-gray-200 hover:border-purple-400 hover:shadow-md transition-all cursor-pointer">
                      <span className="font-semibold text-purple-600 mr-3">{String.fromCharCode(65 + idx)})</span>{option}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-2xl border-l-4 border-orange-400">
                <button onClick={() => setShowAnswer(!showAnswer)} className="px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl font-bold text-lg hover:shadow-lg">
                  {showAnswer ? '🙈 Hide Answer' : '👁️ Show Answer'}
                </button>

                {showAnswer && (
                  <div className="mt-6 space-y-4 animate-fadeIn">
                    <div>
                      <p className="font-bold text-green-700 text-xl mb-2">✅ Answer:</p>
                      <p className="text-lg bg-green-100 p-3 rounded-lg border-2 border-green-300">{currentQuestion.answer}</p>
                    </div>
                    <div>
                      <p className="font-bold text-blue-700 text-lg mb-2">📝 Explanation:</p>
                      <p className="text-gray-700 bg-blue-50 p-4 rounded-lg">{currentQuestion.explanation}</p>
                    </div>
                    <div>
                      <p className="font-bold text-purple-700 text-lg mb-2">💡 Exam Tip:</p>
                      <p className="text-gray-700 bg-purple-50 p-4 rounded-lg italic">{currentQuestion.examTip}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8">
                <button onClick={() => generateQuestion(examBoard!, subject!)} className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-xl hover:shadow-xl">
                  Next Question →
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ExamBoardCard({ title, description, schools, icon, color, onClick }: any) {
  return (
    <button onClick={onClick} className={`bg-gradient-to-br ${color} p-8 rounded-3xl shadow-2xl hover:scale-105 transition-all text-white text-left group`}>
      <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">{icon}</div>
      <h2 className="text-3xl font-bold mb-3">{title}</h2>
      <p className="text-lg mb-4 opacity-90">{description}</p>
      <p className="text-sm opacity-75 border-t border-white/30 pt-4">Used by: {schools}</p>
    </button>
  );
}

function SubjectCard({ title, icon, description, onClick }: any) {
  return (
    <button onClick={onClick} className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all text-left group">
      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{icon}</div>
      <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
      <div className="mt-4 text-purple-600 font-semibold group-hover:translate-x-2 transition-transform inline-block">Start Practice →</div>
    </button>
  );
}
