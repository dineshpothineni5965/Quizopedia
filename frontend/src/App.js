import React, { useState, useEffect } from 'react';
import './App.css';

const CATEGORIES = [
  { id: 'sports', name: 'Sports', icon: '🏆' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬' },
  { id: 'current-affairs', name: 'Current Affairs', icon: '📰' },
  { id: 'history', name: 'History', icon: '🏛️' },
  { id: 'science', name: 'Science', icon: '🔬' },
  { id: 'technology', name: 'Technology', icon: '💻' },
  { id: 'geography', name: 'Geography', icon: '🌍' },
  { id: 'literature', name: 'Literature', icon: '📚' },
  { id: 'arts-culture', name: 'Arts & Culture', icon: '🎨' },
  { id: 'general', name: 'General Knowledge', icon: '💡' }
];

const SAMPLE_QUESTIONS = {
  sports: [
    {
      question: "Which athlete is known as 'The Lightning Bolt'?",
      options: ['Carl Lewis', 'Usain Bolt', 'Michael Johnson', 'Jesse Owens'],
      correct: 1
    },
    {
      question: "In which year did the first modern Olympic Games take place?",
      options: ['1892', '1896', '1900', '1904'],
      correct: 1
    },
    {
      question: "How many players are on a basketball team on the court?",
      options: ['4', '5', '6', '7'],
      correct: 1
    },
    {
      question: "Which country won the FIFA World Cup 2018?",
      options: ['Brazil', 'Germany', 'France', 'Argentina'],
      correct: 2
    },
    {
      question: "What is the diameter of a basketball hoop in inches?",
      options: ['16', '18', '20', '22'],
      correct: 1
    },
    {
      question: "How many Grand Slam tennis tournaments are there?",
      options: ['3', '4', '5', '6'],
      correct: 1
    },
    {
      question: "In cricket, how many runs is a century?",
      options: ['50', '75', '100', '150'],
      correct: 2
    },
    {
      question: "Which sport is known as 'The Sport of Kings'?",
      options: ['Polo', 'Horse Racing', 'Golf', 'Tennis'],
      correct: 1
    },
    {
      question: "How long is an Olympic swimming pool in meters?",
      options: ['25', '50', '75', '100'],
      correct: 1
    },
    {
      question: "What color belt is the highest in karate?",
      options: ['Red', 'Black', 'White', 'Brown'],
      correct: 1
    }
  ],
  
  entertainment: [
    { question: "Which film won the Academy Award for Best Picture in 1994?", options: ['Pulp Fiction','Forrest Gump','The Shawshank Redemption','Four Weddings and a Funeral'], correct: 1 },
    { question: "Who is known as the 'King of Pop'?", options: ['Elvis Presley','Prince','Michael Jackson','Madonna'], correct: 2 },
    { question: "Which TV series features the Starks and Lannisters?", options: ['The Witcher','Game of Thrones','Vikings','Westworld'], correct: 1 },
    { question: "Which actor played the Joker in 'The Dark Knight' (2008)?", options: ['Joaquin Phoenix','Heath Ledger','Jared Leto','Jack Nicholson'], correct: 1 },
    { question: "Which director created the 'Jurassic Park' franchise?", options: ['James Cameron','Steven Spielberg','Christopher Nolan','Ridley Scott'], correct: 1 },
    { question: "Which singer released the album '25' in 2015?", options: ['Adele','Beyoncé','Rihanna','Katy Perry'], correct: 0 },
    { question: "Which movie musical features the song 'Do-Re-Mi'?", options: ['Grease','The Sound of Music','West Side Story','Chicago'], correct: 1 },
    { question: "Which streaming platform produced 'Stranger Things'?", options: ['Hulu','Amazon Prime','Netflix','Disney+'], correct: 2 },
    { question: "Which actor starred as Indiana Jones?", options: ['Harrison Ford','Tom Cruise','Brad Pitt','Mel Gibson'], correct: 0 },
    { question: "Which actress played Hermione Granger in the Harry Potter films?", options: ['Emma Watson','Emma Stone','Natalie Portman','Keira Knightley'], correct: 0 }
  ],

  history: [
    { question: "In which year did World War II end?", options: ['1943','1944','1945','1946'], correct: 2 },
    { question: "Who was the first President of the United States?", options: ['Thomas Jefferson','George Washington','John Adams','James Madison'], correct: 1 },
    { question: "The French Revolution began in which year?", options: ['1776','1789','1804','1815'], correct: 1 },
    { question: "Which ancient civilization built Machu Picchu?", options: ['Aztec','Maya','Inca','Olmec'], correct: 2 },
    { question: "Who discovered penicillin?", options: ['Alexander Fleming','Louis Pasteur','Marie Curie','Joseph Lister'], correct: 0 },
    { question: "The Berlin Wall fell in which year?", options: ['1987','1989','1991','1993'], correct: 1 },
    { question: "Who was the British Prime Minister during most of WWII?", options: ['Neville Chamberlain','Winston Churchill','Clement Attlee','Anthony Eden'], correct: 1 },
    { question: "Which empire was ruled by Genghis Khan?", options: ['Ottoman Empire','Mongol Empire','Roman Empire','Persian Empire'], correct: 1 },
    { question: "Which ship sank in 1912 after hitting an iceberg?", options: ['Lusitania','Titanic','Britannic','Olympic'], correct: 1 },
    { question: "Who led the Indian independence movement with nonviolent resistance?", options: ['Jawaharlal Nehru','Subhas Chandra Bose','Mahatma Gandhi','Sardar Patel'], correct: 2 }
  ],

  science: [
    { question: "What is the chemical symbol for water?", options: ['O2','H2O','CO2','HO2'], correct: 1 },
    { question: "What planet is known as the Red Planet?", options: ['Venus','Mars','Jupiter','Saturn'], correct: 1 },
    { question: "What gas do plants absorb from the atmosphere?", options: ['Oxygen','Nitrogen','Carbon Dioxide','Hydrogen'], correct: 2 },
    { question: "What is the center of an atom called?", options: ['Electron','Nucleus','Proton','Neutron'], correct: 1 },
    { question: "Which particle has a negative charge?", options: ['Proton','Neutron','Electron','Photon'], correct: 2 },
    { question: "Which force keeps planets in orbit around the Sun?", options: ['Magnetism','Friction','Gravity','Electromagnetism'], correct: 2 },
    { question: "What is the speed of light (approx.) in vacuum in km/s?", options: ['300,000','30,000','3,000','300'], correct: 0 },
    { question: "Which vitamin is produced when skin is exposed to sunlight?", options: ['Vitamin A','Vitamin B12','Vitamin C','Vitamin D'], correct: 3 },
    { question: "What is the chemical formula for common table salt?", options: ['NaCl','KCl','CaCO3','MgSO4'], correct: 0 },
    { question: "Which organ pumps blood throughout the body?", options: ['Lungs','Kidney','Heart','Liver'], correct: 2 }
  ],

  technology: [
    { question: "What does 'HTTP' stand for?", options: ['HyperText Transfer Protocol','HighText Transfer Protocol','Hyperlink Transfer Protocol','HyperText Transmission Program'], correct: 0 },
    { question: "Who is known as the co-founder of Microsoft?", options: ['Steve Jobs','Bill Gates','Mark Zuckerberg','Larry Page'], correct: 1 },
    { question: "What does 'CPU' stand for?", options: ['Central Processing Unit','Computer Personal Unit','Central Program Unit','Computer Processing Unit'], correct: 0 },
    { question: "Which company developed the Android operating system?", options: ['Apple','Microsoft','Google','IBM'], correct: 2 },
    { question: "What is the main language for styling web pages?", options: ['HTML','Python','CSS','Java'], correct: 2 },
    { question: "Which technology is used to run containers?", options: ['Docker','MySQL','FTP','SMTP'], correct: 0 },
    { question: "What does 'AI' stand for?", options: ['Automated Input','Artificial Intelligence','Advanced Interface','Alternate Integration'], correct: 1 },
    { question: "Which company makes the iPhone?", options: ['Samsung','Apple','Nokia','Sony'], correct: 1 },
    { question: "Which markup language is used to structure web pages?", options: ['CSS','HTML','JSON','SQL'], correct: 1 },
    { question: "What is 'HTTPS' primarily used for?", options: ['Faster loading','Encrypted web traffic','Search optimization','Image hosting'], correct: 1 }
  ],

  'current-affairs': [
    { question: "Which global body has 193 member states?", options: ['NATO','EU','United Nations','World Bank'], correct: 2 },
    { question: "Which currency is used in Japan?", options: ['Yuan','Dollar','Yen','Won'], correct: 2 },
    { question: "The COP meetings are about which topic?", options: ['Trade','Climate Change','Sports','Education'], correct: 1 },
    { question: "Which country hosted the 2020 Summer Olympics (held in 2021)?", options: ['China','Japan','Brazil','UK'], correct: 1 },
    { question: "Which organization declared COVID-19 a pandemic in 2020?", options: ['CDC','WHO','UNICEF','IMF'], correct: 1 },
    { question: "Which country is the largest by land area?", options: ['Canada','China','Russia','USA'], correct: 2 },
    { question: "Which event in 1989 significantly changed Europe’s map?", options: ['Suez Crisis','Berlin Wall fall','Cuban Missile Crisis','Treaty of Versailles'], correct: 1 },
    { question: "Which city is the capital of Australia?", options: ['Sydney','Melbourne','Canberra','Perth'], correct: 2 },
    { question: "Which body sets interest rates in the United States?", options: ['Treasury','Federal Reserve','SEC','IRS'], correct: 1 },
    { question: "Which country leads the European Union in population (approx.)?", options: ['France','Germany','Italy','Spain'], correct: 1 }
  ],

  geography: [
    { question: "Which is the longest river in the world (commonly cited)?", options: ['Amazon','Nile','Yangtze','Mississippi'], correct: 1 },
    { question: "Mount Everest is part of which mountain range?", options: ['Andes','Rockies','Himalayas','Alps'], correct: 2 },
    { question: "Which country has the largest population?", options: ['India','USA','China','Indonesia'], correct: 2 },
    { question: "Which continent is the Sahara Desert located in?", options: ['Asia','Africa','Australia','South America'], correct: 1 },
    { question: "What is the capital city of France?", options: ['Berlin','Madrid','Rome','Paris'], correct: 3 },
    { question: "Which ocean is the largest on Earth?", options: ['Atlantic','Indian','Pacific','Arctic'], correct: 2 },
    { question: "Which U.S. state is the Grand Canyon located in?", options: ['Utah','Arizona','Nevada','Colorado'], correct: 1 },
    { question: "Which country contains the city of Istanbul?", options: ['Greece','Turkey','Bulgaria','Romania'], correct: 1 },
    { question: "Which is the smallest continent by land area?", options: ['Europe','Australia','Antarctica','South America'], correct: 1 },
    { question: "Which river flows through London?", options: ['Thames','Seine','Danube','Rhine'], correct: 0 }
  ],

  literature: [
    { question: "Who wrote 'Pride and Prejudice'?", options: ['Charlotte Brontë','Jane Austen','Emily Brontë','Mary Shelley'], correct: 1 },
    { question: "Who wrote the play 'Romeo and Juliet'?", options: ['Christopher Marlowe','William Shakespeare','Ben Jonson','John Webster'], correct: 1 },
    { question: "Which novel begins with 'Call me Ishmael'?", options: ['Moby-Dick','Great Expectations','18th Brumaire','Heart of Darkness'], correct: 0 },
    { question: "Who is author of '1984'?", options: ['Aldous Huxley','George Orwell','Ray Bradbury','Kurt Vonnegut'], correct: 1 },
    { question: "Which poet wrote 'The Raven'?", options: ['Walt Whitman','Edgar Allan Poe','Robert Frost','T.S. Eliot'], correct: 1 },
    { question: "Who wrote 'The Odyssey'?", options: ['Homer','Virgil','Sophocles','Euripides'], correct: 0 },
    { question: "Which Russian author wrote 'War and Peace'?", options: ['Dostoevsky','Tolstoy','Chekhov','Gogol'], correct: 1 },
    { question: "Who wrote 'The Great Gatsby'?", options: ['F. Scott Fitzgerald','Ernest Hemingway','John Steinbeck','Thoreau'], correct: 0 },
    { question: "Which novel features the character Atticus Finch?", options: ['To Kill a Mockingbird','The Catcher in the Rye','Of Mice and Men','The Grapes of Wrath'], correct: 0 },
    { question: "Who wrote 'Brave New World'?", options: ['Aldous Huxley','George Orwell','J.R.R. Tolkien','Anthony Burgess'], correct: 0 }
  ]
  

};

function App() {
  const [screen, setScreen] = useState('home');
  const [user, setUser] = useState(null);
  const [category, setCategory] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [answers, setAnswers] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (screen === 'quiz' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && screen === 'quiz') {
      handleNextQuestion();
    }
  }, [timeLeft, screen]);

  const handleRegister = async (name, email, phone) => {
    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone })
      });
      const data = await response.json();
      setUser({ id: data.userId, name });
      setShowModal(false);
      setScreen('categories');
    } catch (error) {
      console.error('Registration error:', error);
    }
  };

  const handleGuestPlay = () => {
    setUser({ name: 'Guest', guest: true });
    setScreen('categories');
  };

  const startQuiz = (cat) => {
    setCategory(cat);
    setCurrentQuestion(0);
    setScore(0);
    setAnswers([]);
    setTimeLeft(60);
    setScreen('quiz');
  };

  const handleAnswer = (answerIndex) => {
    const questions = SAMPLE_QUESTIONS[category.id] || [];
    const isCorrect = questions[currentQuestion].correct === answerIndex;
    
    setAnswers([...answers, { time: 60 - timeLeft, correct: isCorrect }]);
    if (isCorrect) setScore(score + 1);
    
    handleNextQuestion();
  };

  const handleNextQuestion = () => {
    const questions = SAMPLE_QUESTIONS[category.id] || [];
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setTimeLeft(60);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    const totalTime = answers.reduce((sum, a) => sum + a.time, 0);
    const avgTime = Math.round(totalTime / answers.length) || 0;
    const accuracy = Math.round((score / 10) * 100);

    if (!user.guest) {
      try {
        await fetch('http://localhost:5000/api/submit-score', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: user.id,
            category: category.name,
            score,
            accuracy,
            avgTime
          })
        });
      } catch (error) {
        console.error('Submit score error:', error);
      }
    }

    setScreen('results');
  };

  const loadLeaderboard = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/leaderboard');
      const data = await response.json();
      setLeaderboard(data);
      setScreen('leaderboard');
    } catch (error) {
      console.error('Leaderboard error:', error);
    }
  };

  // HOME SCREEN
  if (screen === 'home') {
    return (
      <div className="home-screen">
        <div className="stars"></div>
        <div className="hero-content">
          <div className="logo-container">
            <div className="logo-box">
              <div className="brain-logo">🧠</div>
              <div className="logo-text">QUIZOPEDIA</div>
            </div>
          </div>
          <h1 className="main-title">Quizopedia</h1>
          <p className="subtitle">Test Your Knowledge, Compete with the World</p>
          <div className="button-group">
            <button className="btn-secondary" onClick={handleGuestPlay}>Play as Guest</button>
            <button className="btn-primary" onClick={() => setShowModal(true)}>Sign Up & Play</button>
          </div>
        </div>
        
        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">🧠</div>
            <h3>10 Categories</h3>
            <p>Choose from diverse topics including sports, science, history, and more</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⏱️</div>
            <h3>60-Second Challenges</h3>
            <p>Race against time with 10 exciting questions per quiz</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Global Leaderboard</h3>
            <p>Compete with players worldwide and climb to the top</p>
          </div>
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
              <h2>Join Quizopedia</h2>
              <p className="modal-subtitle">Create your account to save scores and compete on the leaderboard</p>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="John Doe" id="name" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="john@example.com" id="email" />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="+1 234 567 8900" id="phone" />
              </div>
              <button className="btn-primary full-width" onClick={() => {
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const phone = document.getElementById('phone').value;
                handleRegister(name, email, phone);
              }}>Start Playing</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // CATEGORIES SCREEN
  if (screen === 'categories') {
    return (
      <div className="categories-screen">
        <div className="categories-header">
          <h1>Welcome, {user.name}!</h1>
          <p>Select a topic to start your quiz challenge</p>
          <button className="btn-outline" onClick={loadLeaderboard}>View Leaderboard</button>
        </div>
        <div className="categories-grid">
          {CATEGORIES.map(cat => (
            <div key={cat.id} className="category-card" onClick={() => startQuiz(cat)}>
              <div className="category-icon">{cat.icon}</div>
              <h3>{cat.name}</h3>
              <p>10 Questions</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // QUIZ SCREEN
  if (screen === 'quiz') {
    const questions = SAMPLE_QUESTIONS[category.id] || [];
    const q = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / 10) * 100;
    
    return (
      <div className="quiz-screen">
        <div className="quiz-container">
          <div className="quiz-header">
            <span>Question {currentQuestion + 1}/10</span>
            <span className="timer">{timeLeft}s</span>
            <span>Score: {score}</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="question-card">
            <h2>{q.question}</h2>
            <div className="options">
              {q.options.map((option, idx) => (
                <button key={idx} className="option-btn" onClick={() => handleAnswer(idx)}>
                  <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                  <span className="option-text">{option}</span>
                </button>
              ))}
            </div>
            <p className="category-label">Category: {category.name}</p>
          </div>
        </div>
      </div>
    );
  }

  // RESULTS SCREEN
  if (screen === 'results') {
    const avgTime = Math.round(answers.reduce((sum, a) => sum + a.time, 0) / answers.length) || 0;
    const accuracy = Math.round((score / 10) * 100);
    const correct = score;
    const wrong = 10 - score;
    
    return (
      <div className="results-screen">
        <div className="results-container">
          <div className="medal-icon">🏅</div>
          <h1>Good Effort!</h1>
          <p className="completion-text">Quiz Completed</p>
          
          <div className="results-card">
            <h2>Your Results</h2>
            <div className="big-score">{score}/10</div>
            <p className="score-label">Correct Answers</p>
            
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-icon correct">🏆</div>
                <div className="stat-value">{correct}</div>
                <div className="stat-label">Correct</div>
              </div>
              <div className="stat-item">
                <div className="stat-icon accuracy">🎯</div>
                <div className="stat-value">{accuracy}%</div>
                <div className="stat-label">Accuracy</div>
              </div>
              <div className="stat-item">
                <div className="stat-icon time">⏱️</div>
                <div className="stat-value">{avgTime}s</div>
                <div className="stat-label">Avg Time</div>
              </div>
              <div className="stat-item">
                <div className="stat-icon wrong">❌</div>
                <div className="stat-value">{wrong}</div>
                <div className="stat-label">Wrong</div>
              </div>
            </div>
            
            <p className="category-label">Category: {category.name}</p>
          </div>
          
          <div className="results-actions">
            <button className="btn-primary" onClick={() => startQuiz(category)}>Play Again</button>
            <button className="btn-outline" onClick={loadLeaderboard}>View Leaderboard</button>
            <button className="btn-outline" onClick={() => setScreen('categories')}>New Category</button>
          </div>
        </div>
      </div>
    );
  }

  // LEADERBOARD SCREEN
  if (screen === 'leaderboard') {
    return (
      <div className="leaderboard-screen">
        <div className="leaderboard-container">
          <button className="back-btn" onClick={() => setScreen('categories')}>← Back</button>
          <h1>Leaderboard</h1>
          <p className="leaderboard-subtitle">Top performers across all categories</p>
          
          <div className="leaderboard-table">
            <div className="table-header">
              <div>Rank</div>
              <div>Player</div>
              <div>Category</div>
              <div>Score</div>
              <div>Accuracy</div>
              <div>Avg Time</div>
            </div>
            {leaderboard.map((entry, idx) => (
              <div key={idx} className="table-row">
                <div className="rank-cell">
                  {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}
                </div>
                <div>{entry.name}</div>
                <div className="category-cell">{entry.category}</div>
                <div>{entry.score}/10</div>
                <div className="accuracy-cell">{entry.accuracy}%</div>
                <div>{entry.avgTime}s</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default App;