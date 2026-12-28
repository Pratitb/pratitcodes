import './App.css'
import Card from './components/Card'
import Header from './components/Header'
import { projects } from './utils/data'

const App = () => {

  return (
    <div className="min-h-screen bg-mainBg">
      <div className='container'>
        <Header />

        {/* WORK */}
        <div className="cardsWrap">
          {projects?.map((project, index: number) => (
            <Card key={index} screenshot={project?.coverBg} name={project?.name} pills={project?.tech} url={project?.url} github={project?.github} />
          ))}
        </div>

      </div>
    </div>
  )
}

export default App
