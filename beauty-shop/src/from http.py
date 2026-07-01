from http.server import HTTPServer, BaseHTTPRequestHandler

class Website(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header("Content-type", "text/html")
        self.end_headers()

        html = """
        <html>
        <head>
            <title>Blessed Elite Cleaning & Fumigation</title>
        </head>
        <body style="font-family:Arial;text-align:center;background:#f4f4f4;">
            <h1>Blessed Elite Cleaning & Fumigation</h1>
            <h2>Professional Cleaning & Pest Control Services</h2>

            <h3>Our Services</h3>
            <ul style="display:inline-block;text-align:left;">
                <li>Residential Cleaning</li>
                <li>Office Cleaning</li>
                <li>Deep Cleaning</li>
                <li>Sofa Cleaning</li>
                <li>Carpet Cleaning</li>
                <li>Fumigation Services</li>
            </ul>

            <p>Phone: +254 XXX XXX XXX</p>
            <p>Email: info@blessedelite.co.ke</p>
        </body>
        </html>
        """

        self.wfile.write(html.encode())

server = HTTPServer(("localhost", 8000), Website)
print("Website running at http://localhost:8000")
server.serve_forever()