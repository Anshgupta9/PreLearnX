/* eslint-disable react-hooks/static-components */
import { useState } from 'react'
import './App.css'

function App() {
  const [page, setPage] = useState('landing')
  const [selected, setSelected] = useState('')
  const [question, setQuestion] = useState(0)
  const [profileName, setProfileName] = useState('Ansh Gupta')
  const [editing, setEditing] = useState(false)

  const questions = [
    {
      text: 'What does the derivative of a function help us understand?',
      options: ['The rate of change', 'The total area only', 'The maximum value always', "The function's name"]
    },
    {
      text: 'Which concept is a prerequisite for derivatives?',
      options: ['Functions', 'Gradient Descent', 'Probability', 'Matrices']
    },
    {
      text: 'What is the derivative of x²?',
      options: ['2x', 'x', 'x²', '2']
    }
  ]

 const menu = [
  ['Dashboard', 'dashboard'],
  ['Assessment', 'assessment'],
  ['Knowledge Map', 'map'],
  ['Learning Path', 'path'],
  ['My Profile', 'profile'],
  ['Help & Support', 'support']
  ]

  function Sidebar() {
    return (
      <aside className="sidebar">
        <h2 className="side-logo"><span>P</span> PreLearnX</h2>

        <div className="side-menu">
          {menu.map(([name, value]) => (
            <button
              key={value}
              className={page === value ? 'active' : ''}
              onClick={() => setPage(value)}
            >
              {name}
            </button>
          ))}
        </div>

       <button className="support" onClick={() => setPage('support')}>
          Help & Support
       </button>
      </aside>
    )
  }

  function Header({ title, subtitle }) {
    return (
      <header className="page-header">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <button className="profile" onClick={() => setPage('profile')}>
           A
        </button>
      </header>
    )
  }

  function Landing() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <h2><span>P</span> PreLearnX</h2>

        <div className="nav-links">
          <a href="#how">How it works</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <button onClick={() => setPage('login')}>Get Started</button>
        </div>
      </nav>

      <section className="landing-hero">
        <div className="landing-copy">
          <small>LEARN SMARTER, NOT HARDER</small>

          <h1>
            Understand before
            <br />
            you learn.
          </h1>

          <p>
            Find your knowledge gaps, understand concept connections
            and follow a personalised learning path designed for you.
          </p>

          <div className="landing-actions">
            <button onClick={() => setPage('login')}>
              Get Started →
            </button>
            <a href="#how">Discover how it works</a>
          </div>
        </div>

        <div className="hero-art">
          <div className="map-card">
            <h3>Knowledge Map</h3>
            <div className="map-node">Functions</div>
            <div className="map-line"></div>
            <div className="map-node active-node">Derivatives</div>
            <div className="map-line"></div>
            <div className="map-node">Gradient Descent</div>
            <p>Your concepts, connected.</p>
          </div>
        </div>
      </section>

      <section className="journey-section" id="how">
        <small>YOUR LEARNING JOURNEY</small>
        <h2>A learning journey built around you</h2>
        <p>From knowledge gaps to confident learning — all in one place.</p>

        <div className="journey-cards" id="features">
          <div className="journey-card">
            <span className="badge purple">01</span>
            <h3>Check your knowledge</h3>
            <p>Quick assessments reveal what you already know.</p>
          </div>

          <div className="journey-card">
            <span className="badge green">02</span>
            <h3>See concept connections</h3>
            <p>Understand how different topics build on one another.</p>
          </div>

          <div className="journey-card">
            <span className="badge orange">03</span>
            <h3>Follow your learning path</h3>
            <p>Get clear next steps based on your learning gaps.</p>
          </div>
        </div>
      </section>

      <footer className="landing-footer" id="about">
        <h3>PreLearnX</h3>
        <p>Understand Before You Learn.</p>
        <span>© 2026 PreLearnX. All rights reserved.</span>
      </footer>
    </div>
  )
}
  function Login() {
    return (
      <div className="login-page">
        <div className="login-left">
          <h2><span>◆</span> PreLearnX</h2>
          <h1>Learn <span>Smarter,</span><br />Not Harder</h1>
          <p>Identify knowledge gaps, explore concept connections and follow your personalised learning path.</p>

          <div className="login-benefit">✦ Track Your Progress</div>
          <div className="login-benefit">✥ Visualize Dependencies</div>
          <div className="login-benefit">✦ Get AI-Powered Guidance</div>

          <div className="login-progress">
            <small>Your Progress</small>
            <h2>78%</h2>
            <div className="progress-track"><div style={{ width: '78%' }}></div></div>
          </div>
        </div>

        <div className="login-right">
          <button className="create-account">Create Account</button>
          <div className="login-box">
            <div className="login-symbol">◆</div>
            <h2>Welcome Back!</h2>
            <p>Log in to continue your learning journey</p>

            <input type="email" placeholder="✉  Email Address" />
            <input type="password" placeholder="▣  Password" />

            <div className="remember">
              <label><input type="checkbox" /> Remember Me</label>
              <a href="#forgot">Forgot Password?</a>
            </div>

            <button className="login-submit" onClick={() => setPage('dashboard')}>Log In</button>

            <p className="or-text">or continue with</p>

            <div className="social-buttons">
              <button>G Google</button>
              <button>◉ GitHub</button>
            </div>

            <p className="signup-text">Don't have an account? <a href="#signup">Create Account</a></p>
          </div>
        </div>
      </div>
    )
  }

  function Dashboard() {
    return (
      <>
        <Header title="Your learning dashboard" subtitle="A clear view of your progress and what to learn next." />

        <div className="dashboard-banner">
          <div>
            <small>WELCOME BACK, LEARNER</small>
            <h2>Small steps. Strong foundations.</h2>
            <p>You're building momentum — keep going!</p>
          </div>
          <button onClick={() => setPage('path')}>Continue learning</button>
        </div>

        <div className="stats-grid">
          <div className="stat-card"><span className="stat-dot purple-dot"></span><div><h2>72%</h2><p>Overall progress</p></div></div>
          <div className="stat-card"><span className="stat-dot teal-dot"></span><div><h2>8</h2><p>Concepts mastered</p></div></div>
          <div className="stat-card"><span className="stat-dot orange-dot"></span><div><h2>3</h2><p>Topics in progress</p></div></div>
        </div>

        <div className="dashboard-bottom">
          <div className="white-card subject-card">
            <h3>Subject progress</h3>

            {[
              ['Mathematics', '80%'],
              ['Programming', '65%'],
              ['Machine Learning', '42%']
            ].map(([name, value]) => (
              <div className="subject-row" key={name}>
                <div><b>{name}</b><span>{value}</span></div>
                <div className="progress-track"><div style={{ width: value }}></div></div>
              </div>
            ))}
          </div>

          <div className="white-card recommendation">
            <h3>Recommended next</h3>
            <div className="recommend-box">
              <b>Derivatives refresher</b>
              <p>15 min • Foundation topic</p>
            </div>
            <small>Why this?</small>
            <p>It supports your next topic: <b>Gradient Descent</b></p>
            <button onClick={() => setPage('path')}>Start learning →</button>
          </div>
        </div>
      </>
    )
  }

  function Assessment() {
    return (
      <>
        <Header title="Knowledge assessment" subtitle="A few quick questions to understand your learning point." />

        <div className="white-card assessment-card">
          <div className="assessment-info">
            <small>MATHEMATICS / FOUNDATIONS</small>
            <span>{Math.round(((question + 1) / questions.length) * 100)}% completed</span>
          </div>

          <div className="progress-track assessment-progress">
            <div style={{ width: `${((question + 1) / questions.length) * 100}%` }}></div>
          </div>

          <p className="question-count">Question {question + 1} of {questions.length}</p>
          <h3>{questions[question].text}</h3>

          <div className="options-list">
            {questions[question].options.map((option, index) => (
              <button
                key={option}
                className={selected === option ? 'selected-option' : ''}
                onClick={() => setSelected(option)}
              >
                <span>{String.fromCharCode(65 + index)}</span>
                {option}
              </button>
            ))}
          </div>

          <p className="review-note">You can review your answers before submitting.</p>

          <div className="assessment-actions">
            <button className="previous-btn" onClick={() => {
              setQuestion(Math.max(0, question - 1))
              setSelected('')
            }}>Previous</button>

            <button className="next-btn" onClick={() => {
              if (question < questions.length - 1) {
                setQuestion(question + 1)
                setSelected('')
              } else {
                setPage('map')
                setQuestion(0)
                setSelected('')
              }
            }}>{question === questions.length - 1 ? 'Submit' : 'Next'}</button>
          </div>
        </div>
      </>
    )
  }

  function KnowledgeMap() {
    return (
      <>
        <Header title="Your knowledge map" subtitle="See how concepts connect and what foundations come first." />

        <div className="white-card map-card">
          <small>GRADIENT DESCENT — PREREQUISITE MAP</small>
          <p>Build understanding one concept at a time.</p>

          <div className="concept-flow">
            <div className="concept mastered"><span>● Mastered</span><h4>Functions</h4></div>
            <span className="arrow">→</span>
            <div className="concept progress"><span>● In progress</span><h4>Derivatives</h4></div>
            <span className="arrow">→</span>
            <div className="concept learning"><span>● To learn</span><h4>Partial derivatives</h4></div>
            <span className="arrow">→</span>
            <div className="concept goal"><span>● Next goal</span><h4>Gradient Descent</h4></div>
          </div>

          <div className="map-legend">
            <small>MAP LEGEND</small>
            <div>
              <span className="legend-mastered">● Mastered</span>
              <span className="legend-progress">● In progress</span>
              <span className="legend-learning">● To learn</span>
              <span className="legend-goal">● Goal</span>
            </div>
            <p>Tip: Select a concept to explore its subtopics and learning resources.</p>
          </div>
        </div>
      </>
    )
  }

  function LearningPath() {
    const steps = [
      ['Review functions', 'Foundation • 20 min', 'Completed', 'completed'],
      ['Understand derivatives', 'Core concept • 35 min', 'In progress', 'in-progress'],
      ['Learn partial derivatives', 'Build the connection • 25 min', 'Up next', 'up-next'],
      ['Explore Gradient Descent', 'Apply your knowledge • 30 min', 'Locked', 'locked']
    ]

    return (
      <>
        <Header title="Your personalised learning path" subtitle="A focused sequence based on the concepts you need next." />

        <div className="white-card learning-card">
          <small>YOUR NEXT GOAL</small>
          <h2>Understand Gradient Descent</h2>
          <p>4 steps • About 2 hours • Your pace</p>

          <div className="steps-list">
            {steps.map(([name, detail, status, type], index) => (
              <div className="learning-step" key={name}>
                <span className={`step-number ${type}`}>{index + 1}</span>
                <div className="step-info">
                  <h4>{name}</h4>
                  <p>{detail}</p>
                </div>
                <b className={type}>{status}</b>
              </div>
            ))}
          </div>

          <button className="continue-btn" onClick={() => setPage('assessment')}>Continue step 2</button>
        </div>
      </>
    )
  }
    function Profile() {
    return (
      <>
        <Header title="My Profile" subtitle="Manage your personal and academic information." />

        <div className="white-card" style={{ padding: '30px', marginTop: '25px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
            <div className="profile" style={{ width: '65px', height: '65px', fontSize: '25px' }}>A</div>
            <div>
              <h2>{profileName}</h2>
              <p>PreLearnX Learner</p>
            </div>
          </div>

          <h3 style={{ marginBottom: '20px' }}>Personal Information</h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <p>Full Name</p>
              <input
                type="text"
                value={profileName}
                disabled={!editing}
                onChange={(e) => setProfileName(e.target.value)}
              />
            </div>

            <div>
              <p>Email Address</p>
              <input type="email" value="ansh@example.com" disabled />
            </div>

            <div>
              <p>Course</p>
              <input type="text" value="B.Tech CSE (AI & DS)" disabled />
            </div>

            <div>
              <p>Semester</p>
              <input type="text" value="Current Semester" disabled />
            </div>
          </div>

          <button
            style={{ marginTop: '25px', padding: '12px 25px' }}
            onClick={() => setEditing(!editing)}
          >
            {editing ? 'Save Changes' : 'Edit Profile'}
          </button>

          <h3 style={{ marginTop: '35px', marginBottom: '20px' }}>Learning Statistics</h3>

          <div className="stats-grid">
            <div className="stat-card">
              <div><h2>72%</h2><p>Overall Progress</p></div>
            </div>
            <div className="stat-card">
              <div><h2>8</h2><p>Concepts Mastered</p></div>
            </div>
            <div className="stat-card">
              <div><h2>3</h2><p>Topics in Progress</p></div>
            </div>
          </div>
        </div>
      </>
    )
  }
    function Support() {
    return (
      <>
        <Header title="Help & Support" subtitle="We're here to help you with your learning journey." />

        <div className="white-card" style={{ padding: '30px', marginTop: '25px' }}>
          <h3>Frequently Asked Questions</h3>

          <div style={{ marginTop: '25px' }}>
            <h4>1. What is PreLearnX?</h4>
            <p>A learning platform that identifies knowledge gaps and creates personalised learning paths.</p>
          </div>

          <div style={{ marginTop: '25px' }}>
            <h4>2. How does the Knowledge Map work?</h4>
            <p>It shows connections between concepts and helps you understand which topics to learn first.</p>
          </div>

          <div style={{ marginTop: '25px' }}>
            <h4>3. How can I track my progress?</h4>
            <p>You can check your learning progress and mastered concepts on your Dashboard.</p>
          </div>

          <div style={{ marginTop: '25px' }}>
            <h4>4. What is the Learning Path?</h4>
            <p>It provides an organised sequence of topics based on your learning needs.</p>
          </div>

          <hr style={{ margin: '30px 0', border: '0', borderTop: '1px solid #e5e4e7' }} />

          <h3>Still need help?</h3>
          <p style={{ marginTop: '10px' }}>Have a question or facing an issue? Reach out to our support team.</p>

          <div style={{ marginTop: '20px' }}>
            <b>Email Support</b>
            <p>support@prelearnx.com</p>
          </div>

          <button style={{ marginTop: '20px', padding: '12px 25px' }}>
            Contact Support
          </button>
        </div>
      </>
    )
  }

  if (page === 'landing') return <Landing />
  if (page === 'login') return <Login />

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        {page === 'dashboard' && <Dashboard />}
        {page === 'assessment' && <Assessment />}
        {page === 'map' && <KnowledgeMap />}
        {page === 'path' && <LearningPath />}
        {page === 'profile' && <Profile />}
        {page === 'support' && <Support />}
      </main>
    </div>
  )
}

export default App