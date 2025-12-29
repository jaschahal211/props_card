import react from 'react'
import "bootstrap-icons/font/bootstrap-icons.css";


import React from 'react';
import "bootstrap-icons/font/bootstrap-icons.css";

const Card = (props) => {
  return (
    <div className='card'>
      <div id="top">
        <img src={props.logo} alt={props.company + " logo"} />
        <span id="save">Save <i className="bi bi-bookmark"></i></span>
      </div>

      <div id="center">
        <h2>{props.company} <span id="day">{props.daysAgo} days ago</span></h2>
        <h1>{props.role}</h1>
        <p>{props.type}</p>
        <p>{props.level}</p>
      </div>

      <div id="bottom">
        <div className="rate-location">
          <h3>{props.rate}/hour</h3>
          <p className="location">{props.location}</p>
        </div>
        <button>Apply now</button>
      </div>
    </div>
  );
};

export default Card;
