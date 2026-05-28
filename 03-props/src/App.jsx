import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div>
      <Card user='Aman' age={18} img='https://images.pexels.com/photos/30902411/pexels-photo-30902411.jpeg' /> 
      <Card user='Sana' age={19} img='https://images.pexels.com/photos/13998719/pexels-photo-13998719.jpeg' />
      <Card user='Ali' age={20} img='https://images.pexels.com/photos/6498090/pexels-photo-6498090.jpeg' />
    </div>
    
  )
}

export default App