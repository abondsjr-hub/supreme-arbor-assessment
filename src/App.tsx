import { useState } from 'react'
import FormWizard from './components/FormWizard'
import HistoryView from './components/HistoryView'

type View = 'form' | 'history'

export default function App() {
  const [view, setView] = useState<View>('form')

  return (
    <>
      {view === 'form' && <FormWizard onViewHistory={() => setView('history')} />}
      {view === 'history' && <HistoryView onBack={() => setView('form')} />}
    </>
  )
}
