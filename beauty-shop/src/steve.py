<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Blessed Elite Cleaning & Fumigation</title>

<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet">

<style>
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Segoe UI',sans-serif;
}

body{
    line-height:1.6;
    color:#333;
}

header{
    background:#0b3d91;
    color:white;
    position:fixed;
    width:100%;
    top:0;
    z-index:1000;
}

.navbar{
    max-width:1200px;
    margin:auto;
    display:flex;
    justify-content:space-between;
    align-items:center;
    padding:15px 20px;
}

.logo{
    font-size:28px;
    font-weight:bold;
}

.logo span{
    color:#ffd700;
}

nav ul{
    display:flex;
    list-style:none;
}

nav ul li{
    margin-left:25px;
}

nav ul li a{
    color:white;
    text-decoration:none;
    font-weight:500;
}

.hero{
    height:100vh;
    background:
    linear-gradient(rgba(0,0,0,.6),rgba(0,0,0,.6)),
    url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1500&q=80');
    background-size:cover;
    background-position:center;
    display:flex;
    justify-content:center;
    align-items:center;
    text-align:center;
    color:white;
}

.hero-content{
    max-width:800px;
}

.hero h1{
    font-size:60px;
    margin-bottom:20px;
}

.hero p{
    font-size:22px;
    margin-bottom:30px;
}

.btn{
    display:inline-block;
    padding:15px 30px;
    background:#ffd700;
    color:#000;
    text-decoration:none;
    border-radius:5px;
    font-weight:bold;
}

section{
    padding:90px 10%;
}

.section-title{
    text-align:center;
    font-size:40px;
    color:#0b3d91;
    margin-bottom:40px;
}

.about{
    text-align:center;
    max-width:900px;
    margin:auto;
}

.services{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
    gap:25px;
}

.card{
    background:white;
    padding:30px;
    border-radius:12px;
    box-shadow:0 5px 15px rgba(0,0,0,.1);
    text-align:center;
}

.card i{
    font-size:45px;
    color:#0b3d91;
    margin-bottom:15px;
}

.card h3{
    margin-bottom:10px;
}

.why-us{
    background:#f8f9fa;
}

.features{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
    gap:25px;
}

.feature{
    text-align:center;
}

.feature i{
    color:#0b3d91;
    font-size:40px;
    margin-bottom:10px;
}

.booking-form{
    max-width:700px;
    margin:auto;
    background:white;
    padding:40px;
    border-radius:15px;
    box-shadow:0 5px 15px rgba(0,0,0,.1);
}

.booking-form input,
.booking-form textarea,
.booking-form select{
    width:100%;
    padding:15px;
    margin-bottom:15px;
    border:1px solid #ddd;
    border-radius:5px;
}

.booking-form button{
    width:100%;
    background:#0b3d91;
    color:white;
    border:none;
    padding:15px;
    border-radius:5px;
    font-size:18px;
    cursor:pointer;
}

.contact{
    background:#0b3d91;
    color:white;
    text-align:center;
}

.contact p{
    margin:10px 0;
}

footer{
    background:#062c68;
    color:white;
    text-align:center;
    padding:20px;
}

.whatsapp{
    position:fixed;
    bottom:20px;
    right:20px;
    width:60px;
    height:60px;
    background:#25D366;
    color:white;
    border-radius:50%;
    display:flex;
    justify-content:center;
    align-items:center;
    font-size:30px;
    text-decoration:none;
}

@media(max-width:768px){

.hero h1{
    font-size:38px;
}

.navbar{
    flex-direction:column;
}

nav ul{
    margin-top:10px;
    flex-wrap:wrap;
    justify-content:center;
}
}
</style>
</head>

<body>

<header>
<div class="navbar">
<div class="logo">
Blessed <span>Elite</span>
</div>

<nav>
<ul>
<li><a href="#home">Home</a></li>
<li><a href="#about">About</a></li>
<li><a href="#services">Services</a></li>
<li><a href="#booking">Book Service</a></li>
<li><a href="#contact">Contact</a></li>
</ul>
</nav>
</div>
</header>

<section class="hero" id="home">
<div class="hero-content">
<h1>Professional Cleaning & Fumigation Services</h1>

<p>
Delivering exceptional residential, commercial,
deep cleaning and pest control solutions
across Kenya.
</p>

<a href="#booking" class="btn">Book Our Services</a>
</div>
</section>

<section id="about">
<h2 class="section-title">About Us</h2>

<div class="about">
<p>
Blessed Elite Cleaning & Fumigation is a trusted cleaning and
pest control company dedicated to providing high-quality,
affordable and reliable services. Our trained professionals
use modern equipment and eco-friendly products to ensure
clean, healthy and safe environments for homes,
offices, schools, hospitals and businesses.
</p>
</div>
</section>

<section id="services">
<h2 class="section-title">Our Services</h2>

<div class="services">

<div class="card">
<i class="fas fa-home"></i>
<h3>Residential Cleaning</h3>
<p>Professional cleaning for homes, apartments and estates.</p>
</div>

<div class="card">
<i class="fas fa-building"></i>
<h3>Office Cleaning</h3>
<p>Daily and scheduled cleaning services for offices.</p>
</div>

<div class="card">
<i class="fas fa-spray-can"></i>
<h3>Fumigation Services</h3>
<p>Control of bedbugs, cockroaches, termites, rodents and pests.</p>
</div>

<div class="card">
<i class="fas fa-broom"></i>
<h3>Deep Cleaning</h3>
<p>Intensive cleaning for kitchens, washrooms and entire premises.</p>
</div>

<div class="card">
<i class="fas fa-couch"></i>
<h3>Sofa Cleaning</h3>
<p>Professional upholstery and sofa cleaning services.</p>
</div>

<div class="card">
<i class="fas fa-hotel"></i>
<h3>Post Construction Cleaning</h3>
<p>Removal of dust and debris after construction projects.</p>
</div>

</div>
</section>

<section class="why-us">
<h2 class="section-title">Why Choose Us?</h2>

<div class="features">

<div class="feature">
<i class="fas fa-award"></i>
<h3>Professional Team</h3>
<p>Experienced and highly trained cleaners.</p>
</div>

<div class="feature">
<i class="fas fa-clock"></i>
<h3>Reliable Service</h3>
<p>On-time and dependable service delivery.</p>
</div>

<div class="feature">
<i class="fas fa-leaf"></i>
<h3>Eco-Friendly Products</h3>
<p>Safe and environmentally friendly solutions.</p>
</div>

<div class="feature">
<i class="fas fa-shield-alt"></i>
<h3>Quality Assurance</h3>
<p>Customer satisfaction guaranteed.</p>
</div>

</div>
</section>

<section id="booking">
<h2 class="section-title">Book a Service</h2>

<form class="booking-form">

<input type="text" placeholder="Full Name" required>

<input type="email" placeholder="Email Address" required>

<input type="tel" placeholder="Phone Number" required>

<select required>
<option>Select Service</option>
<option>Residential Cleaning</option>
<option>Office Cleaning</option>
<option>Deep Cleaning</option>
<option>Fumigation</option>
<option>Sofa Cleaning</option>
<option>Post Construction Cleaning</option>
</select>

<textarea rows="5"
placeholder="Describe your requirements"></textarea>

<button type="submit">Submit Booking</button>

</form>
</section>

<section class="contact" id="contact">
<h2>Contact Us</h2>

<p><i class="fas fa-phone"></i> +254 700 000 000</p>

<p><i class="fas fa-envelope"></i> info@blessedelite.co.ke</p>

<p><i class="fas fa-location-dot"></i> Nairobi, Kenya</p>
</section>

<footer>
<p>
© 2026 Blessed Elite Cleaning & Fumigation.
All Rights Reserved.
</p>
</footer>

<a href="https://wa.me/254700000000" class="whatsapp">
<i class="fab fa-whatsapp"></i>
</a>

</body>
</html>