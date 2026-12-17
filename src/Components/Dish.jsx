import React from 'react'
import burger from '../../public/burger.png'

function Dish(props) {
  return (
    <div>
        
        <div class="bg-amber-950 h-90 w-64 rounded-xl ml-4">
        {/* <div>{props.img}</div> */}
        <img src={props.image} class="h-52 w-64 rounded-xl"/>
        <div class="flex text-lg font-semibold mt-1.5 pl-2">
        <h1 class="text-white">{props.name}</h1>
        <p class="text-white ml-20">$120</p>
        </div>
        <h2 class="text-white text-sm pl-2">Crispy chicken that with cheese,thousand spicy sauce, iceburg lesture, tomato, onion & pickles</h2>
        <hr class="text-amber-900 mt-1.5 mb-1.5"/>
        <div class="text-center"><button class="bg-orange-500 text-white h-7 w-60 rounded-xl">Order Now</button></div>
        </div>
    </div>
  )
}

export default Dish
