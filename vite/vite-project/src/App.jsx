
import './App.css'

import Profilecard from './profilecard.jsX'

import Header from './headerComp'
import Info from './infocomp'
import Features from './featurecomp'
import Greeting from './greet'
import SimpleForm from './form'
function App() {
  

  return (
    <>
      
      <Profilecard/>
< Header />
<Info/>

<Features/>

      <Greeting name="Alice" />
      <Greeting name="Bob" />
      <Greeting />
   <SimpleForm/>



    </>
  )
}


export default App
