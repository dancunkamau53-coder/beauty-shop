from flask import Flask, render_template_string

app = Flask(__name__)

HTML = """
<!DOCTYPE html>
<html>
<head>
    <title>Blessed Elite Cleaning & Fumigation</title>
    <style>
        body{
            margin:0;
            font-family:Arial,sans-serif;
            background:#f4f4f4;
        }

        header{
            background:#0b3d91;
            color:white;
            padding:20px;
            text-align:center;
        }

        nav{
            background:#062c68;
            padding:10px;
            text-align:center;
        }

        nav a{
            color:white;
            text-decoration:none;
            margin:15px;
        }

        .hero{
            background:#0b3d91;
            color:white;
            text-align:center;
            padding:100px 20px;
        }

        .btn{
            display:inline-block;
            background:gold;
            color:black;
            padding:12px 20px;
            text-decoration:none;
            border-radius:5px;
        }

        .container{
            width:90%;
            margin:auto;
            padding:40px 0;
        }

        .services{
            display:grid;
            grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
            gap:20px;
        }

        .card{
            background:white;
            padding:20px;
            border-radius:10px;
            box-shadow:0 2px 10px rgba(0,0,0,0.1);
        }

        footer{
            background:#062c68;
            color:white;
            text-align:center;
            padding:20px;
            margin-top:40px;
        }
    </style>
</head>
<body>

<header>
    <h1>Blessed Elite Cleaning & Fumigation</h1>
</header>

<nav>
    <a href="#">Home</a>
    <a href="#">About</a>
    <a href="#">Services</a>
    <a href="#">Contact</a>
</nav>

<section class="hero">
    <h1>Professional Cleaning & Fumigation Services</h1>
    <p>Keeping Homes, Offices & Businesses Clean and Safe</p>
    <a href="#" class="btn">Book Now</a>
</section>

<div class="container">
    <h2>Our Services</h2>

    <div class="services">
        <div class="card">
            <h3>Residential Cleaning</h3>
            <p>Complete house cleaning services.</p>
        </div>

        <div class="card">
            <h3>Office Cleaning</h3>
            <p>Professional office maintenance.</p>
        </div>

        <div class="card">
            <h3>Fumigation</h3>
            <p>Bedbugs, termites, rodents and pest control.</p>
        </div>

        <div class="card">
            <h3>Sofa Cleaning</h3>
            <p>Deep upholstery and carpet cleaning.</p>
        </div>
    </div>
</div>

<footer>
    <p>&copy; 2026 Blessed Elite Cleaning & Fumigation</p>
</footer>

</body>
</html>
"""

@app.route("/")
def home():
    return render_template_string(HTML)

if __name__ == "__main__":
    app.run(debug=True)