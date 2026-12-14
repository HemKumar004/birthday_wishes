import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import WelcomeScreen from './components/WelcomeScreen'
import BirthdayCelebration from './components/BirthdayCelebration'
import BestieProposal from './components/BestieProposal'
import YesCelebration from './components/YesCelebration'
import FinalSurprise from './components/FinalSurprise'
import FloatingBackground from './components/FloatingBackground'
import './App.css'

const SCENES = {
  WELCOME: 'welcome',
  BIRTHDAY: 'birthday',
  PROPOSAL: 'proposal',
  YES_CELEBRATION: 'yes_celebration',
  FINAL: 'final',
}

export default function App() {
  const [scene, setScene] = useState(SCENES.WELCOME)

  return (
    <div className="app-shell">
      <FloatingBackground />
      <AnimatePresence mode="wait">
        {scene === SCENES.WELCOME && (
          <WelcomeScreen key="welcome" onOpen={() => setScene(SCENES.BIRTHDAY)} />
        )}
        {scene === SCENES.BIRTHDAY && (
          <BirthdayCelebration key="birthday" onNext={() => setScene(SCENES.PROPOSAL)} />
        )}
        {scene === SCENES.PROPOSAL && (
          <BestieProposal key="proposal" onYes={() => setScene(SCENES.YES_CELEBRATION)} />
        )}
        {scene === SCENES.YES_CELEBRATION && (
          <YesCelebration key="yes" onNext={() => setScene(SCENES.FINAL)} />
        )}
        {scene === SCENES.FINAL && <FinalSurprise key="final" />}
      </AnimatePresence>
    </div>
  )
}
