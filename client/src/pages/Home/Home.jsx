import React from 'react'
import Hero from '../../components/Hero/Hero'

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      
      <section className="popular-services">
        <div className="container">
          <h2>Popular Services</h2>
          <div className="services-grid">
            <div className="service-card">Hair</div>
            <div className="service-card">Nails</div>
            <div className="service-card">Facials</div>
            <div className="service-card">Massage</div>
            <div className="service-card">Makeup</div>
            <div className="service-card">Barber</div>
          </div>
        </div>
      </section>

      <section className="featured-products">
        <div className="container">
          <h2>Featured Products</h2>
          {/* Products will be rendered here */}
        </div>
      </section>

      <section className="why-choose-us">
        <div className="container">
          <h2>Why Choose Us</h2>
          {/* Content here */}
        </div>
      </section>

      <section className="latest-offers">
        <div className="container">
          <h2>Latest Offers</h2>
          {/* Offers here */}
        </div>
      </section>

      <section className="customer-reviews">
        <div className="container">
          <h2>Customer Reviews</h2>
          {/* Reviews here */}
        </div>
      </section>
    </div>
  )
}
