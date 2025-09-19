import React from 'react'
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import Photo from './Photo';

const Controls = ({setCurrentIndex, hanyKep, imageUrl}) => {

  return (
    <div className='row' style={{alignItems:'center', justifyContent:'space-around'}}>
        <div className="col-md-1 elso" onClick={()=>setCurrentIndex(prev => prev == 0 ? prev = hanyKep-1: prev-1)} style={{textAlign:'center',padding:'10px', width:'50px', height:'50px', backgroundColor:'gray', borderRadius:'50%', color:'white', cursor:'pointer'}}> <FaChevronLeft/></div>
        <div className="col-md-10 pb-3"> <Photo imageUrl={imageUrl}/></div>
        <div className="col-md-1 masodik" onClick={()=>setCurrentIndex(prev => prev == hanyKep-1 ? prev = 0: prev+1)} style={{textAlign:'center', padding:'10px', width:'50px', height:'50px', backgroundColor:'gray', borderRadius:'50%', color:'white', cursor:'pointer'}}> <FaChevronRight/></div>
    </div>
  )
}

export default Controls
