import axios from 'axios'
import React, { useEffect, useState } from 'react'

const App = () => {

const [userData,setUserData]= useState([])

const [Index, setIndex] = useState(1)


useEffect(()=>{
  getData()
})


const getData = async ()=>{
const response = await  axios.get(`https://picsum.photos/v2/list?page=${Index}&limit=10`)

setUserData(response.data)

  
}

let printUserData = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2  -translate-y-1/2 -translate-x-1/2 '>Loading....</h3>



if(userData.length>0){
  printUserData= userData.map(function(e,id){
    return <a href={e.download_url} target='_blank'>
      <div>
       <div className='h-50 flex overflow-hidden items-center w-60 bg-white rounded-xl'>
        <img className='h-full w-full object-cover ' src={e.download_url} alt="" />
    </div>
    <h2 className=' font-bold text-lg '>{e.author}</h2>
    </div>
    </a>
  })
}


  return (
    <div className=' h-screen p-4 overflow-auto bg-black text-white '>
   
     <div className='flex flex-wrap gap-2'>
           {printUserData}
     </div>
     <div className='flex justify-center gap-5 items-center p-4 '>
      <button onClick={()=>{
        if(Index>1){setIndex(Index-1)
        setUserData([])
        }
        
      }} className='bg-amber-300 text-sm cursor-pointer text-black rounded px-4 py-2 font-semibold'>Prev</button>
      <button onClick={()=>{
        setIndex(Index+1)
        setUserData([])
      }} className='bg-amber-300 text-black text-sm cursor-pointer rounded px-4 py-2 font-semibold'>Next</button>
     </div>
     </div>
  )
}

export default App