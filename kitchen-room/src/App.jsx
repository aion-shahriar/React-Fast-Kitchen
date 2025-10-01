

import './App.css'
import Heading from './components/Heading'
import Navbar from './components/Navbar'


function App() {
  
  
  

  return (
    <>
      <div className='w-11/12 mx-auto py-3'>
        <header>
          <Navbar></Navbar>
        </header>
        <section className='mt-5'>
          <Heading>Kitchen Room</Heading>
        </section>
      </div>
  
    </>
  )
}

export default App
