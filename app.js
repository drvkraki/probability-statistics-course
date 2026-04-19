const { useState, useEffect } = React;

// Simple placeholder icons for reliability across environments
const Icon = ({ name }) => {
  const icons = {
    BookOpen: "📖",
    Video: "🎥",
    Award: "🏆",
    Clock: "🕒",
    CheckCircle: "✅",
    Lock: "🔒",
    Menu: "☰",
    X: "✕",
    BarChart3: "📊",
    Trophy: "🏆",
    ExternalLink: "🔗"
  };
  return React.createElement('span', { role: "img", "aria-label": name, className: "mr-2" }, icons[name] || "•");
};

const CoursePlatform = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedModule, setSelectedModule] = useState(null);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [quizStartTime, setQuizStartTime] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  const [progress, setProgress] = useState(() => {
    const saved = {};
    COURSE_DATA.modules.forEach(m => {
      saved[m.id] = {
        completed: false,
        bestScore: 0,
        attempts: 0,
        lastAttempt: null
      };
    });
    return saved;
  });

  const isModuleUnlocked = (moduleId) => {
    if (moduleId === 1) return true;
    const prevModule = progress[moduleId - 1];
    return prevModule && prevModule.completed;
  };

  const startQuiz = (module, mode) => {
    const moduleQuestions = QUESTION_BANK.filter(q => q.moduleId === module.id);
    const shuffled = [...moduleQuestions].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, module.questionsPerAttempt);
    
    setCurrentQuiz({ module, questions: selected, mode });
    setQuizStartTime(Date.now());
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setShowResult(false);
    setCurrentView('quiz');
  };

  const submitAnswer = (answerIndex) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQuestionIndex]: answerIndex });
  };

  const calculateScore = () => {
    let correct = 0;
    currentQuiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correct) correct++;
    });
    return Math.round((correct / currentQuiz.questions.length) * 100);
  };

  const submitQuiz = () => {
    const score = calculateScore();
    const moduleId = currentQuiz.module.id;
    
    if (currentQuiz.mode === 'exam') {
      const newProgress = {
        ...progress,
        [moduleId]: {
          ...progress[moduleId],
          attempts: progress[moduleId].attempts + 1,
          bestScore: Math.max(progress[moduleId].bestScore, score),
          completed: score >= COURSE_DATA.passingScore || progress[moduleId].completed,
          lastAttempt: new Date().toISOString()
        }
      };
      setProgress(newProgress);
    }
    
    setShowResult(true);
  };

  const currentQuestion = currentQuiz?.questions[currentQuestionIndex];

  const renderDashboard = () => {
    const completedModules = Object.values(progress).filter(p => p.completed).length;
    const totalModules = COURSE_DATA.modules.length;
    const overallProgress = Math.round((completedModules / totalModules) * 100);

    return React.createElement('div', { className: 'space-y-6' },
      React.createElement('div', { className: 'bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white shadow-lg' },
        React.createElement('h1', { className: 'text-3xl font-bold mb-2' }, COURSE_DATA.courseTitle),
        React.createElement('p', { className: 'text-blue-100' }, "Instructor: " + COURSE_DATA.instructor),
        React.createElement('div', { className: 'mt-4' },
          React.createElement('div', { className: 'flex justify-between text-sm mb-2' },
            React.createElement('span', null, 'Overall Progress'),
            React.createElement('span', null, overallProgress + '%')
          ),
          React.createElement('div', { className: 'w-full bg-blue-900/50 rounded-full h-3 backdrop-blur-sm' },
            React.createElement('div', {
              className: 'bg-white h-3 rounded-full transition-all duration-1000',
              style: { width: overallProgress + '%' }
            })
          )
        )
      ),
      React.createElement('div', { className: 'grid gap-4' },
        COURSE_DATA.modules.map(module => {
          const unlocked = isModuleUnlocked(module.id);
          const moduleProgress = progress[module.id];
          
          return React.createElement('div', {
            key: module.id,
            className: "border rounded-lg p-6 " + (unlocked ? 'bg-white cursor-pointer hover:shadow-lg transition-all transform hover:-translate-y-1' : 'bg-gray-50 opacity-60'),
            onClick: () => unlocked && (setSelectedModule(module), setCurrentView('module'))
          },
            React.createElement('div', { className: 'flex items-start justify-between' },
              React.createElement('div', { className: 'flex-1' },
                React.createElement('div', { className: 'flex items-center gap-3 mb-2' },
                  React.createElement('span', {
                    className: "text-2xl font-bold " + (moduleProgress.completed ? 'text-green-600' : 'text-gray-400')
                  }, module.id),
                  React.createElement('div', null,
                    React.createElement('h3', { className: 'text-xl font-semibold' }, module.title),
                    React.createElement('p', { className: 'text-gray-600 text-sm' }, module.description)
                  )
                ),
                moduleProgress.attempts > 0 && React.createElement('div', { className: 'flex gap-4 mt-3 text-sm' },
                  React.createElement('span', { className: 'flex items-center gap-1 font-medium' },
                    React.createElement(Icon, { name: 'Trophy' }),
                    "Best Score: " + moduleProgress.bestScore + "%"
                  ),
                  React.createElement('span', { className: 'text-gray-500' },
                    "Attempts: " + moduleProgress.attempts + "/" + module.maxAttempts
                  )
                )
              ),
              React.createElement('div', { className: 'flex items-center' },
                moduleProgress.completed
                  ? React.createElement('div', { className: 'bg-green-100 p-2 rounded-full' }, React.createElement(Icon, { name: 'CheckCircle' }))
                  : unlocked
                  ? React.createElement('div', { className: 'bg-blue-100 p-2 rounded-full' }, React.createElement(Icon, { name: 'BookOpen' }))
                  : React.createElement('div', { className: 'bg-gray-200 p-2 rounded-full' }, React.createElement(Icon, { name: 'Lock' }))
              )
            )
          );
        })
      ),
      completedModules === totalModules && React.createElement('div', { className: 'bg-yellow-50 border-2 border-yellow-400 rounded-lg p-8 text-center shadow-md' },
        React.createElement('div', { className: 'text-5xl mb-4' }, '🎓'),
        React.createElement('h3', { className: 'text-2xl font-bold text-yellow-900 mb-2' }, 'Congratulations!'),
        React.createElement('p', { className: 'text-yellow-800' }, 'You have successfully completed all modules of the Probability and Statistics course!')
      )
    );
  };

  const renderModuleDetails = () => {
    if (!selectedModule) return null;
    
    const moduleProgress = progress[selectedModule.id];
    const canTakeExam = moduleProgress.attempts < selectedModule.maxAttempts;

    return React.createElement('div', { className: 'space-y-6 animate-in fade-in duration-500' },
      React.createElement('button', {
        onClick: () => { setSelectedModule(null); setCurrentView('dashboard'); },
        className: 'text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-2 group'
      }, React.createElement('span', { className: 'group-hover:-translate-x-1 transition-transform' }, '←'), 'Back to Dashboard'),
      
      React.createElement('div', { className: 'bg-white rounded-lg border p-6 shadow-sm' },
        React.createElement('h2', { className: 'text-2xl font-bold mb-2' }, selectedModule.title),
        React.createElement('p', { className: 'text-gray-600 mb-4' }, selectedModule.description),
        
        moduleProgress.completed && React.createElement('div', { className: 'bg-green-50 border border-green-200 rounded-lg p-4 mb-4 flex items-center gap-3' },
          React.createElement(Icon, { name: 'CheckCircle' }),
          React.createElement('p', { className: 'text-green-800 font-medium' },
            "Module Completed! Your best score is " + moduleProgress.bestScore + "%"
          )
        )
      ),
      
      React.createElement('div', { className: 'bg-white rounded-lg border p-6 shadow-sm' },
        React.createElement('h3', { className: 'text-xl font-semibold mb-4 flex items-center gap-2' },
          React.createElement(Icon, { name: 'BookOpen' }),
          'Study Materials'
        ),
        React.createElement('div', { className: 'grid gap-3' },
          selectedModule.materials.map((material, idx) =>
            React.createElement('a', {
              key: idx,
              href: material.url,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'flex items-center gap-3 p-4 border rounded-lg hover:bg-blue-50 hover:border-blue-200 transition-all group'
            },
              material.type === 'pdf' && React.createElement('span', { className: 'text-red-500' }, React.createElement(Icon, { name: 'BookOpen' })),
              material.type === 'video' && React.createElement('span', { className: 'text-blue-500' }, React.createElement(Icon, { name: 'Video' })),
              material.type === 'link' && React.createElement('span', { className: 'text-green-500' }, React.createElement(Icon, { name: 'ExternalLink' })),
              React.createElement('span', { className: 'flex-1 font-medium group-hover:text-blue-700' }, material.title),
              React.createElement('span', { className: 'text-gray-400 group-hover:translate-x-1 transition-transform' }, '→')
            )
          )
        )
      ),
      
      React.createElement('div', { className: 'bg-white rounded-lg border p-6 shadow-sm' },
        React.createElement('h3', { className: 'text-xl font-semibold mb-4 flex items-center gap-2' },
          React.createElement(Icon, { name: 'BarChart3' }),
          'Assessment'
        ),
        React.createElement('div', { className: 'space-y-4' },
          React.createElement('p', { className: 'text-gray-600' },
            "Ready to test your knowledge? Complete the quiz to unlock the next module. Passing score is " + COURSE_DATA.passingScore + "%."
          ),
          React.createElement('div', { className: 'flex flex-col sm:flex-row gap-3' },
            React.createElement('button', {
              onClick: () => startQuiz(selectedModule, 'practice'),
              className: 'flex-1 bg-blue-100 text-blue-700 py-3 rounded-lg font-bold hover:bg-blue-100 transition shadow-sm'
            }, 'Practice Mode (Unlimited)'),
            React.createElement('button', {
              onClick: () => canTakeExam && startQuiz(selectedModule, 'exam'),
              disabled: !canTakeExam,
              className: "flex-1 py-3 rounded-lg font-bold transition shadow-sm " + (canTakeExam ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed')
            }, "Exam Mode (" + moduleProgress.attempts + "/" + selectedModule.maxAttempts + ")")
          ),
          React.createElement('div', { className: 'flex items-center gap-4 text-sm text-gray-500 bg-gray-50 p-3 rounded-lg' },
            React.createElement('span', { className: 'flex items-center gap-1' }, React.createElement(Icon, { name: 'Clock' }), selectedModule.quizTime + " min"),
            React.createElement('span', { className: 'flex items-center gap-1' }, React.createElement(Icon, { name: 'BarChart3' }), selectedModule.questionsPerAttempt + " questions")
          )
        )
      )
    );
  };

  const renderQuiz = () => {
    if (!currentQuiz) return null;

    if (showResult) {
      const score = calculateScore();
      const passed = score >= COURSE_DATA.passingScore;
      
      return React.createElement('div', { className: 'max-w-2xl mx-auto space-y-6 animate-in zoom-in duration-300' },
        React.createElement('div', {
          className: "rounded-xl p-10 text-center shadow-lg " + (passed ? 'bg-green-50 border-2 border-green-500' : 'bg-red-50 border-2 border-red-500')
        },
          React.createElement('div', { className: 'text-7xl font-black mb-4 ' + (passed ? 'text-green-600' : 'text-red-600') }, score + "%"),
          React.createElement('h3', {
            className: "text-3xl font-bold mb-2 " + (passed ? 'text-green-800' : 'text-red-800')
          }, passed ? 'Congratulations! You Passed!' : 'Keep Trying!'),
          React.createElement('p', { className: "text-lg " + (passed ? 'text-green-700' : 'text-red-700') },
            passed
              ? currentQuiz.mode === 'exam' ? 'The next module is now unlocked for you.' : 'Excellent practice session!'
              : "You need " + COURSE_DATA.passingScore + "% to pass this module. Review the study materials and try again."
          )
        ),
        
        React.createElement('div', { className: 'bg-white rounded-lg border p-6 space-y-6 shadow-sm' },
          React.createElement('h4', { className: 'font-bold text-xl border-b pb-2' }, 'Detailed Review'),
          currentQuiz.questions.map((q, idx) => {
            const userAnswer = selectedAnswers[idx];
            const isCorrect = userAnswer === q.correct;
            
            return React.createElement('div', {
              key: idx,
              className: "p-5 rounded-lg border-l-4 shadow-sm " + (isCorrect ? 'border-green-500 bg-green-50/30' : 'border-red-500 bg-red-50/30')
            },
              React.createElement('p', { className: 'font-bold text-lg mb-3' }, "Question " + (idx + 1) + ": " + q.question),
              React.createElement('div', { className: 'space-y-2 text-sm' },
                React.createElement('p', { className: "font-medium " + (isCorrect ? 'text-green-700' : 'text-red-700') },
                  "Your answer: " + q.options[userAnswer] + (isCorrect ? ' ✓' : ' ✗')
                ),
                !isCorrect && React.createElement('p', { className: 'text-green-800 font-bold' },
                  "Correct answer: " + q.options[q.correct]
                ),
                React.createElement('div', { className: 'mt-3 p-3 bg-white/50 rounded italic text-gray-700' },
                   React.createElement('span', { className: 'font-bold not-italic' }, 'Explanation: '),
                   q.explanation
                )
              )
            );
          })
        ),
        
        React.createElement('button', {
          onClick: () => {
            setCurrentView('module');
            setCurrentQuiz(null);
          },
          className: 'w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-md'
        }, 'Back to Module')
      );
    }

    return React.createElement('div', { className: 'max-w-3xl mx-auto space-y-6 animate-in slide-in-from-bottom duration-500' },
      React.createElement('div', { className: 'bg-white rounded-lg border p-4 shadow-sm flex justify-between items-center' },
        React.createElement('div', { className: 'flex items-center gap-4' },
          React.createElement('div', { className: 'flex flex-col' },
            React.createElement('span', { className: 'text-xs text-gray-500 uppercase font-bold' }, 'Progress'),
            React.createElement('span', { className: 'font-bold text-blue-600' },
              "Question " + (currentQuestionIndex + 1) + " of " + currentQuiz.questions.length
            )
          ),
          React.createElement('div', { className: 'h-8 w-px bg-gray-200' }),
          React.createElement('span', {
            className: "px-3 py-1 rounded-full text-xs font-bold " + (currentQuiz.mode === 'exam' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800')
          }, currentQuiz.mode === 'exam' ? 'EXAM' : 'PRACTICE')
        ),
        React.createElement('div', { className: 'flex items-center gap-2 text-gray-600 font-mono font-bold bg-gray-50 px-3 py-1 rounded-lg' },
          React.createElement(Icon, { name: 'Clock' }),
          React.createElement('span', null,
            Math.floor((Date.now() - quizStartTime) / 60000) + ":" + String(Math.floor(((Date.now() - quizStartTime) / 1000) % 60)).padStart(2, '0')
          )
        )
      ),
      
      React.createElement('div', { className: 'bg-white rounded-xl border p-8 shadow-md' },
        React.createElement('h3', { className: 'text-2xl font-bold mb-8 text-gray-800 leading-tight' }, currentQuestion.question),
        React.createElement('div', { className: 'grid gap-4' },
          currentQuestion.options.map((option, idx) =>
            React.createElement('button', {
              key: idx,
              onClick: () => submitAnswer(idx),
              className: "w-full text-left p-5 rounded-xl border-2 transition-all " + (
                selectedAnswers[currentQuestionIndex] === idx
                  ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-100'
                  : 'border-gray-100 hover:border-gray-200 bg-gray-50/50 hover:bg-white'
              ),
            },
              React.createElement('div', { className: 'flex items-center' },
                React.createElement('div', {
                  className: "w-8 h-8 rounded-full flex items-center justify-center mr-4 font-bold " + (
                    selectedAnswers[currentQuestionIndex] === idx ? 'bg-blue-600 text-white' : 'bg-white text-gray-400 border'
                  )
                }, String.fromCharCode(65 + idx)),
                React.createElement('span', { className: "font-medium " + (selectedAnswers[currentQuestionIndex] === idx ? 'text-blue-900' : 'text-gray-700') }, option)
              )
            )
          )
        ),
        React.createElement('div', { className: 'mt-10 pt-6 border-t flex justify-between' },
          React.createElement('button', {
            onClick: () => setCurrentQuestionIndex(prev => Math.max(0, prev - 1)),
            disabled: currentQuestionIndex === 0,
            className: "px-6 py-2 rounded-lg font-bold transition " + (currentQuestionIndex === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100')
          }, '← Previous'),
          currentQuestionIndex === currentQuiz.questions.length - 1
            ? React.createElement('button', {
                onClick: submitQuiz,
                disabled: selectedAnswers[currentQuestionIndex] === undefined,
                className: "px-10 py-3 rounded-xl font-black text-white transition transform hover:scale-105 active:scale-95 " + (selectedAnswers[currentQuestionIndex] === undefined ? 'bg-gray-400' : 'bg-green-600 hover:bg-green-700 shadow-lg')
              }, 'Finish Quiz')
            : React.createElement('button', {
                onClick: () => setCurrentQuestionIndex(prev => prev + 1),
                disabled: selectedAnswers[currentQuestionIndex] === undefined,
                className: "px-10 py-3 rounded-xl font-black text-white transition transform hover:scale-105 active:scale-95 " + (selectedAnswers[currentQuestionIndex] === undefined ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700 shadow-lg')
              }, 'Next Question →')
        )
      )
    );
  };

  return React.createElement('div', { className: 'min-h-screen bg-gray-50 flex font-sans' },
    React.createElement('aside', {
      className: (sidebarOpen ? 'w-72' : 'w-20') + " bg-white border-r transition-all duration-300 flex flex-col shadow-xl z-20"
    },
      React.createElement('div', { className: 'p-6 border-b flex items-center justify-between bg-blue-600 text-white' },
        sidebarOpen && React.createElement('span', { className: 'font-black text-xl tracking-tight' }, 'COURSE LMS'),
        React.createElement('button', { onClick: () => setSidebarOpen(!sidebarOpen), className: 'p-2 hover:bg-blue-700 rounded-lg transition-colors' },
          sidebarOpen ? React.createElement(Icon, { name: 'X' }) : React.createElement(Icon, { name: 'Menu' })
        )
      ),
      React.createElement('nav', { className: 'flex-1 p-4 space-y-2' },
        React.createElement('button', {
          onClick: () => { setCurrentView('dashboard'); setSelectedModule(null); setCurrentQuiz(null); },
          className: "w-full flex items-center gap-3 p-4 rounded-xl font-bold transition " + (currentView === 'dashboard' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-100')
        },
          React.createElement(Icon, { name: 'BarChart3' }),
          sidebarOpen && React.createElement('span', null, 'Dashboard')
        )
      ),
      sidebarOpen && React.createElement('div', { className: 'p-6 bg-gray-50 border-t' },
        React.createElement('div', { className: 'text-xs font-bold text-gray-400 uppercase mb-2' }, 'System Status'),
        React.createElement('div', { className: 'flex items-center text-sm text-green-600 font-bold' },
          React.createElement('div', { className: 'w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse' }),
          'Online & Synced'
        )
      )
    ),

    React.createElement('main', { className: 'flex-1 overflow-y-auto' },
      React.createElement('header', { className: 'bg-white border-b h-20 flex items-center px-10 justify-between sticky top-0 z-10 shadow-sm' },
        React.createElement('div', { className: 'flex items-center gap-4' },
          selectedModule && React.createElement('span', { className: 'text-gray-300 font-bold' }, 'Modules / '),
          React.createElement('h2', { className: 'font-black text-xl text-gray-800' },
            currentView === 'dashboard' ? 'Course Dashboard' :
            currentView === 'quiz' ? ("Quiz: " + currentQuiz.module.title) :
            selectedModule?.title
          )
        ),
        React.createElement('div', { className: 'hidden md:flex items-center gap-4' },
           React.createElement('div', { className: 'text-right' },
              React.createElement('p', { className: 'text-sm font-bold text-gray-800' }, 'Student Portal'),
              React.createElement('p', { className: 'text-xs text-gray-500' }, 'University ID: 2026-VK')
           ),
           React.createElement('div', { className: 'w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600 border-2 border-blue-200' }, 'S')
        )
      ),
      React.createElement('div', { className: 'p-10 max-w-6xl mx-auto' },
        currentView === 'dashboard' ? renderDashboard() :
        currentView === 'quiz' ? renderQuiz() :
        renderModuleDetails()
      )
    )
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(CoursePlatform));
