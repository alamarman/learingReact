import React from 'react'
import Left from './Left'
import Right from './Right'

const Center = (props) => {
  return (
    <div className='py-10  px-13 h-[85vh] flex gap-20 items-center'> 
      <Left/>
      <Right user={props.user}/>
    </div>
  )
}

export default Center
