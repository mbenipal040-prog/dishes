import React from 'react'
import Dish from './Components/Dish'
import burger from '../public/burger.png'
import naga from '../public/naga.png'
import pizza from '../public/pizza.png'

function App() {
  return (
    <div>
      <div class="bg-black m-6 rounded-xl">
      <div class="text-center">
      <h1 class="text-2xl text-white">Our Signature Dishes</h1>
      <p class="text-white text-sm mt-2">From classic fvourites to modern cuinary creations, our menu is designed to tantalize your taste</p>
      <p class="text-white text-sm">buds. Every dish is made with the freshest ingredients and an extra dash of love.</p>
      </div>
      <div class="flex mt-4 justify-center">
      <Dish name="Cheese Burger" image={burger}/>
      <Dish name="Wrap Pizza" image={pizza}/>
      <Dish name="Naga Subway" image={naga}/>
      </div>
      </div>
    </div>
  )
}

export default App
