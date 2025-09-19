import React from 'react'

const Header = ({melyik, hanyKep}) => {

  return (
    <div className='betu'>
      <h1>Fotógaléria</h1>
      <h5 style={{color:'gray'}}>Kép {melyik} / {hanyKep}</h5>
      <h5 style={{color:'gray'}}>Lapozz a képek között a gombokkal!</h5>
    </div>
  )
}

export default Header
