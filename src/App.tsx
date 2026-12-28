import { useState } from 'react'
import './App.css'
import Card from './components/Card'
import Header from './components/Header'
import TechPill from './components/TechPill'
import { projects } from './utils/data'

const App = () => {

  const [activePill, setActivePill] = useState('all')
  const handlePill = (gt: string | undefined) => {
    setActivePill(gt ?? '')
  }

  const getTech = [...new Set(projects.map(p => p.tech).flat())]
  const finalTech = ['all', ...getTech]

  const getProjects = () => {
    if (activePill === 'all') return projects
    return projects.filter(p => p.tech?.includes(activePill))
  }

  return (
    <div className="min-h-screen bg-mainBg">
      <div className='container'>

        <Header />

        {/* TECH FILTER PILLS */}
        <div className='flex gap-2 mt-4 max-w-fit overflow-y-auto'>
          {finalTech.map(gt => <TechPill key={gt} label={gt} active={activePill} getActionFn={() => handlePill(gt)} />)}
        </div>

        {/* PROJECTS */}
        <div className="cardsWrap">
          {getProjects()?.map((project, index: number) => (
            <Card key={index} screenshot={project?.coverBg} name={project?.name} pills={project?.tech} url={project?.url} github={project?.github} />
          ))}
        </div>

      </div>
    </div>
  )
}

export default App
