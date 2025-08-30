import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PersonalInfoContextProvider } from './contexts/PersonalInfoContext.jsx'
import { ContactContextProvider } from './contexts/ContactContext.jsx'
import { AboutContextProvider } from './contexts/AboutContext.jsx'
import { SocialAccountContextProvider } from './contexts/SocialAccountContext.jsx'
import { ExperienceContextProvider } from './contexts/ExperienceContext.jsx'
import { EducationContextProvider } from './contexts/EducationContext.jsx'
import { SkillContextProvider } from './contexts/SkillContext.jsx'
import { InterestContextProvider } from './contexts/InterestContext.jsx'
import { AwardContextProvider } from './contexts/AwardContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PersonalInfoContextProvider>
      <ContactContextProvider>
        <AboutContextProvider>
          <SocialAccountContextProvider>
            <ExperienceContextProvider>
              <EducationContextProvider>
                <SkillContextProvider>
                  <InterestContextProvider>
                    <AwardContextProvider>
                      <App />
                    </AwardContextProvider>
                  </InterestContextProvider>
                </SkillContextProvider>
              </EducationContextProvider>
            </ExperienceContextProvider>
          </SocialAccountContextProvider>
        </AboutContextProvider>
      </ContactContextProvider>
    </PersonalInfoContextProvider>
  </StrictMode>,
)
