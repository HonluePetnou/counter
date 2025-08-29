import { useState } from "react"

export default function Counter() {

  const [count, setCount] = useState(100);

  return (
    <div className='flex flex-col items-center'>
       <span className="text-3xl ">
        Counter have been select {count} times
      </span> 
      <div className="flex w-full justify-around gap-2">
          <button 
            className="p-1 bg-green-500 text-white mt-4 w-1/3 rounded-sm"
            onClick={() =>setCount(count+1)}
          >
            Increment
          </button>
                <button 
            className="p-1 bg-red-500 text-white mt-4 w-1/3 rounded-sm"
            onClick={() =>setCount(count-1)}
          >
            decrement
          </button>
                <button 
            className="p-1 text-center bg-black text-white mt-4 w-1/3 rounded-sm"
            onClick={() =>setCount(0)}
          >
           reset
          </button>
      </div>

    </div>
  )
}
