import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { kepekUrl } from './data'
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header'
import Photo from './components/Photo'
import Controls from './components/Controls'

function App() {
  const [kepekLista, setKepekLista] = useState(kepekUrl)
  const [currentIndex, setCurrentIndex] = useState(0)

  return (
    <>
    <div style={{height:'100vh', margin:'0 auto', display:'flex', justifyContent:'center', alignItems:'center'}}>
      <div style={{maxWidth:'1200px', height:'fit-content', boxShadow:'0px 0px 10px 1px gray', borderRadius:'10px', backgroundColor:'lightgray', textAlign:'center'}} className='container-fluid'>
        <Header melyik={currentIndex+1} hanyKep={kepekLista.length}/>
        <div className='pb-5'>
          <Controls className='row' setCurrentIndex={setCurrentIndex} hanyKep={kepekLista.length} imageUrl={kepekLista[currentIndex]}/>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
