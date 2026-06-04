import React from 'react'
import { Bookmark } from 'lucide-react'

function Cards(props) {
  return (
   <div className='parrent'>
      <div className="card">
        <div className="top">
          <img src={props.brandLogo} alt="" />
          <button>Save <Bookmark size={14}/></button>
        </div>

        <div className="center">

          <h2>{props.company} <span>{props.post}</span></h2>
          <h3>{props.post}</h3>
          <div className="tag">
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>

        </div>


        <div className="bottom">
          <div className='charge'>
            <h3>{props.pay}</h3>
            <p>{props.location}</p>
          </div>
          <button>Apply NOW !</button>
        </div>


      </div>

    </div>
  )
}

export default Cards
