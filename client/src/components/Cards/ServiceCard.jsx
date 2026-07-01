import React from 'react'

export default function ServiceCard({ service }) {
  return (
    <div className="service-card">
      {service.image && <img src={service.image} alt={service.name} />}
      <h3>{service.name}</h3>
      <p className="description">{service.description}</p>
      <p className="price">${service.price}</p>
      <p className="duration">{service.duration} min</p>
      <button className="btn-book">Book Now</button>
    </div>
  )
}
