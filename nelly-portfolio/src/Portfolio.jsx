import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './App.css'

function Portfolio() {
  const [activeSection, setActiveSection] = useState('')
  const [expandedSections, setExpandedSections] = useState({
    profile: true,
    competencies: true,
    experience: true,
    skills: true,
    qualifications: true,
    achievements: true,
    referees: true
  })

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.section')
      const scrollPosition = window.scrollY + 150

      sections.forEach(section => {
        const sectionTop = section.offsetTop
        const sectionHeight = section.offsetHeight
        const sectionId = section.getAttribute('id')

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="app-wrapper">
      {/* Fixed Navigation Bar */}
      <nav className="fixed-nav">
        <div className="nav-container">
          <div className="nav-logo">N.N</div>
          <div className="nav-links">
            <button 
              className={activeSection === 'profile' ? 'nav-link active' : 'nav-link'}
              onClick={() => scrollToSection('profile')}
            >
              Profile
            </button>
            <button 
              className={activeSection === 'competencies' ? 'nav-link active' : 'nav-link'}
              onClick={() => scrollToSection('competencies')}
            >
              Skills
            </button>
            <button 
              className={activeSection === 'experience' ? 'nav-link active' : 'nav-link'}
              onClick={() => scrollToSection('experience')}
            >
              Experience
            </button>
            <button 
              className={activeSection === 'qualifications' ? 'nav-link active' : 'nav-link'}
              onClick={() => scrollToSection('qualifications')}
            >
              Education
            </button>
            <button 
              className={activeSection === 'achievements' ? 'nav-link active' : 'nav-link'}
              onClick={() => scrollToSection('achievements')}
            >
              Achievements
            </button>
            <button 
              className={activeSection === 'referees' ? 'nav-link active' : 'nav-link'}
              onClick={() => scrollToSection('referees')}
            >
              Contact
            </button>
          </div>
          <button className="print-btn" onClick={handlePrint} title="Print/Download PDF">
            📄 Print
          </button>
        </div>
      </nav>

      <div className="container">
        {/* Header Section */}
        <div className="header animate-fade-in">
          <div className="header-content">
            <h1 className="header-title">NELLY NASHIMIYU</h1>
            <div className="header-subtitle">Project Manager & Digital Marketing Specialist</div>
            <div className="contact-info">
              <a href="tel:+254769177225" className="contact-badge">
                <span className="contact-icon">📱</span>
                <span>+254 769177225</span>
              </a>
              <a href="mailto:nashimiyunelly@gmail.com" className="contact-badge">
                <span className="contact-icon">✉️</span>
                <span>nashimiyunelly@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Profile Summary */}
        <section id="profile" className="section animate-slide-up">
          <div className="section-header">
            <h2>
              <span className="section-icon">👤</span>
              Profile Summary
            </h2>
            <button 
              className="toggle-btn"
              onClick={() => toggleSection('profile')}
              aria-label="Toggle section"
            >
              {expandedSections.profile ? '−' : '+'}
            </button>
          </div>
          {expandedSections.profile && (
            <div className="profile-summary animate-fade-in">
              <p>I am a proactive and a results-driven professional who thrives at the intersection of project management and digital marketing. With a Certificate in Digital Marketing and Email Marketing already under my belt—and as a final-year Bachelor of Science in Project Management student—I combine strategic planning expertise with hands-on digital campaigns to deliver measurable impact. Over the course of my studies and practical projects, I have developed robust skills in social media management, audience segmentation, and content optimization, enabling me to boost engagement, elevate brand awareness, and generate quantifiable ROI. I excel at coordinating cross-functional teams, managing timelines and budgets, and leveraging data-driven insights to refine campaigns in real time. I'm eager to apply this unique skill set to drive innovation and growth in today's fast-paced digital landscape.</p>
            </div>
          )}
        </section>

        {/* Core Competencies */}
        <section id="competencies" className="section animate-slide-up">
          <div className="section-header">
            <h2>
              <span className="section-icon">💼</span>
              Core Competencies
            </h2>
            <button 
              className="toggle-btn"
              onClick={() => toggleSection('competencies')}
              aria-label="Toggle section"
            >
              {expandedSections.competencies ? '−' : '+'}
            </button>
          </div>
          {expandedSections.competencies && (
            <div className="competencies-grid animate-fade-in">
              <div className="competency-item">Digital Marketing Skills majoring in Social media management and running ads</div>
              <div className="competency-item">Email Marketing</div>
              <div className="competency-item">Communication skills</div>
              <div className="competency-item">Computer skills</div>
              <div className="competency-item">Leadership skills</div>
              <div className="competency-item">Critical thinking</div>
              <div className="competency-item">Teamwork</div>
              <div className="competency-item">Organizational skills</div>
              <div className="competency-item">Foundations in AI</div>
              <div className="competency-item">Problem Solving</div>
            </div>
          )}
        </section>

        {/* Working Experience */}
        <section id="experience" className="section animate-slide-up">
          <div className="section-header">
            <h2>
              <span className="section-icon">💼</span>
              Working Experience
            </h2>
            <button 
              className="toggle-btn"
              onClick={() => toggleSection('experience')}
              aria-label="Toggle section"
            >
              {expandedSections.experience ? '−' : '+'}
            </button>
          </div>
          {expandedSections.experience && (
            <div className="experience-list animate-fade-in">
              <div className="experience-item">
                <div className="experience-timeline">
                  <div className="timeline-dot"></div>
                  <div className="timeline-line"></div>
                </div>
                <div className="experience-content">
                  <div className="job-header">
                    <div>
                      <div className="job-title">Associate Project Manager Intern</div>
                      <div className="company-name">Excelerate</div>
                    </div>
                    <div className="job-period">June 2025 – July 2025</div>
                  </div>
                  <div className="job-duties">
                    <ul>
                      <li>Conducted an in depth research on AI tools that can be integrated in project management</li>
                      <li>Selected the best recommended tool of my convenience to be integrated in a project event.</li>
                      <li>Created a project plan for Excelerate Global Fair Career Event for 2025.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="experience-item">
                <div className="experience-timeline">
                  <div className="timeline-dot"></div>
                  <div className="timeline-line"></div>
                </div>
                <div className="experience-content">
                  <div className="job-header">
                    <div>
                      <div className="job-title">Intern Community Manager</div>
                      <div className="company-name">My Dream Vacations & Safaris</div>
                    </div>
                    <div className="job-period">Jan 2024 to date</div>
                  </div>
                  <div className="job-duties">
                    <ul>
                      <li>Post on their social media platforms <Link to="/samples" className="samples-btn">Samples</Link></li>
                      <li>Communicate to the whatsapp community</li>
                      <li>Send emails to companies and hotels on their offers</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="experience-item">
                <div className="experience-timeline">
                  <div className="timeline-dot"></div>
                  <div className="timeline-line"></div>
                </div>
                <div className="experience-content">
                  <div className="job-header">
                    <div>
                      <div className="job-title">Sales lady</div>
                      <div className="company-name">Glamour unveiled limited</div>
                    </div>
                    <div className="job-period">June 2023 - December 2023</div>
                  </div>
                  <div className="job-duties">
                    <ul>
                      <li>Receiving incoming clients and helping them in selecting a product</li>
                      <li>Managing clients and delivering their orders</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="experience-item">
                <div className="experience-timeline">
                  <div className="timeline-dot"></div>
                </div>
                <div className="experience-content">
                  <div className="job-header">
                    <div>
                      <div className="job-title">Project manager</div>
                      <div className="company-name">KPLC</div>
                    </div>
                    <div className="job-period">August 2022 to December 2022</div>
                  </div>
                  <div className="job-duties">
                    <ul>
                      <li>Analysis of the year's financial budget allocation for projects of 2023</li>
                      <li>Organizing repair and maintenance projects</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Skills and Competencies */}
        <section id="skills" className="section animate-slide-up">
          <div className="section-header">
            <h2>
              <span className="section-icon">⚡</span>
              Skills and Competencies
            </h2>
            <button 
              className="toggle-btn"
              onClick={() => toggleSection('skills')}
              aria-label="Toggle section"
            >
              {expandedSections.skills ? '−' : '+'}
            </button>
          </div>
          {expandedSections.skills && (
            <div className="skills-list animate-fade-in">
              <div className="skill-item">
                <div className="skill-icon">✓</div>
                <div className="skill-text">Strong organizational and interpersonal skills with the ability to prioritize, multitask and work effectively.</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">✓</div>
                <div className="skill-text">Self-motivated, able to work both independently to complete tasks and respond to department requests as well as collaborating with others to utilize resources and knowledge in identifying high-quality solutions.</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">✓</div>
                <div className="skill-text">Ability to accomplish multiple tasks within the agreed-upon timeframes through effective prioritization of duties and functions in a fast-paced and multicultural environment.</div>
              </div>
            </div>
          )}
        </section>

        {/* Professional Qualification */}
        <section id="qualifications" className="section animate-slide-up">
          <div className="section-header">
            <h2>
              <span className="section-icon">🎓</span>
              Professional Qualification
            </h2>
            <button 
              className="toggle-btn"
              onClick={() => toggleSection('qualifications')}
              aria-label="Toggle section"
            >
              {expandedSections.qualifications ? '−' : '+'}
            </button>
          </div>
          {expandedSections.qualifications && (
            <div className="qualifications-list animate-fade-in">
              <div className="qualification-item">
                <div className="qualification-badge">🏆</div>
                <div className="qualification-content">
                  <strong>Digital Marketing Trainer's Certification</strong>
                  <span>ILO, ITC ILO & Microsoft</span>
                </div>
              </div>
              <div className="qualification-item">
                <div className="qualification-badge">📚</div>
                <div className="qualification-content">
                  <strong>Digital Marketing</strong>
                  <span>ILO, ITC ILO & Microsoft</span>
                </div>
              </div>
              <div className="qualification-item">
                <div className="qualification-badge">📧</div>
                <div className="qualification-content">
                  <strong>Email Marketing</strong>
                  <span>SkillUp, Certificate in Email Marketing</span>
                </div>
              </div>
              <div className="qualification-item">
                <div className="qualification-badge">🎯</div>
                <div className="qualification-content">
                  <strong>Digital Marketing</strong>
                  <span>GESSIHC Hub/GIZ/GFA Digital Skills, Certificate in Digital Marketing</span>
                </div>
              </div>
              <div className="qualification-item">
                <div className="qualification-badge">🌍</div>
                <div className="qualification-content">
                  <strong>Germany Level 1</strong>
                  <span>Certificate by Goethe-Institut</span>
                </div>
              </div>
              <div className="qualification-item">
                <div className="qualification-badge">🎓</div>
                <div className="qualification-content">
                  <strong>Kenya Certificate of Secondary Education (K.C.S.E)</strong>
                  <span>Ng'iya girls high school, 2016-2019. Mean grade B</span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Achievement */}
        <section id="achievements" className="section animate-slide-up">
          <div className="section-header">
            <h2>
              <span className="section-icon">🏅</span>
              Achievement
            </h2>
            <button 
              className="toggle-btn"
              onClick={() => toggleSection('achievements')}
              aria-label="Toggle section"
            >
              {expandedSections.achievements ? '−' : '+'}
            </button>
          </div>
          {expandedSections.achievements && (
            <div className="achievements-list animate-fade-in">
              <div className="achievement-item">Managing My Dream Vacations' email marketing.</div>
              <div className="achievement-item">Making recommendations for My Dreams Vacation social media pages.</div>
              <div className="achievement-item">Successful managing an online group for My Dreams Vacation.</div>
              <div className="achievement-item">Successfully engaging with clients and increasing the sales by 5%</div>
              <div className="achievement-item">Creating a project plan for Excelerate Global Fair Career Event for 2025.</div>
            </div>
          )}
        </section>

        {/* Referees */}
        <section id="referees" className="section animate-slide-up">
          <div className="section-header">
            <h2>
              <span className="section-icon">📞</span>
              Referees
            </h2>
            <button 
              className="toggle-btn"
              onClick={() => toggleSection('referees')}
              aria-label="Toggle section"
            >
              {expandedSections.referees ? '−' : '+'}
            </button>
          </div>
          {expandedSections.referees && (
            <div className="referees-grid animate-fade-in">
              <div className="referee-card">
                <div className="referee-avatar">DN</div>
                <div className="referee-name">Dan Nyatuka</div>
                <div className="referee-company">KPLC</div>
                <div className="referee-email">
                  <a href="mailto:DNyatuka@kplc.co.ke">DNyatuka@kplc.co.ke</a>
                </div>
              </div>
              <div className="referee-card">
                <div className="referee-avatar">RI</div>
                <div className="referee-name">Racheal Irungu</div>
                <div className="referee-company">Glaxo Tech Elearning | Digital Marketing Trainer</div>
                <div className="referee-email">
                  <a href="mailto:rayirungu.digifyke@gmail.com">rayirungu.digifyke@gmail.com</a>
                </div>
              </div>
              <div className="referee-card">
                <div className="referee-avatar">AS</div>
                <div className="referee-name">Ahmed Shaheer</div>
                <div className="referee-company">Excelerate | Associate Project Manager</div>
                <div className="referee-email">
                  <a href="mailto:ahmedshaheer@vempower.org">ahmedshaheer@vempower.org</a>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default Portfolio

