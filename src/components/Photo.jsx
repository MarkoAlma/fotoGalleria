import React from 'react'

const Photo = ({imageUrl}) => {
  return (
    <div>
      <img className='img-fluid' style={{borderRadius:'10px'}} src={imageUrl['url']} alt="" />
    </div>
  )
}

export default Photo
