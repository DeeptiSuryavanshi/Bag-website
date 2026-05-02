from flask import Flask, render_template, request, jsonify
import time

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/shop')
def shop():
    products = [
        {"id": 1, "name": "The Aurelia Satchel", "price": 2450.00, "image": "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=600&auto=format&fit=crop"},
        {"id": 2, "name": "Midnight Noir Clutch", "price": 1850.00, "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600&auto=format&fit=crop"},
        {"id": 3, "name": "Ivory Horizon Tote", "price": 3200.00, "image": "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=600&auto=format&fit=crop"},
        {"id": 4, "name": "Gilded Cage Mini", "price": 4100.00, "image": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=600&auto=format&fit=crop"},
        {"id": 5, "name": "The Obsidian Hobo", "price": 2100.00, "image": "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?q=80&w=600&auto=format&fit=crop"},
        {"id": 6, "name": "Desert Rose Crossbody", "price": 1650.00, "image": "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?q=80&w=600&auto=format&fit=crop"}
    ]
    return render_template('boutique.html', products=products)

@app.route('/contact')
def contact():
    return render_template('concierge.html')

@app.route('/api/chat', methods=['POST'])
def chat_api():
    data = request.get_json()
    msg = data.get('message', '').lower()
    time.sleep(1) # Simulate thinking
    
    if "recommend" in msg or "suggest" in msg:
        reply = "Based on your exquisite taste, I highly recommend 'The Aurelia Satchel' in Ivory. It transitions seamlessly from day to evening. Would you like me to add it to your viewing room?"
    elif "price" in msg or "cost" in msg:
        reply = "Our collection ranges from $1,650 to $4,100, reflecting the unparalleled craftsmanship and rare materials of our heritage pieces."
    elif "shipping" in msg:
        reply = "We offer complimentary white-glove delivery globally for all our clients. Each piece arrives in our signature velvet-lined presentation box."
    else:
        reply = "Welcome to our Concierge service. I am your personal stylist. How may I assist you with our luxury collection today?"
        
    return jsonify({"reply": reply})

@app.route('/api/checkout', methods=['POST'])
def checkout_api():
    time.sleep(1.5)
    return jsonify({"status": "success", "message": "Payment processed securely. Thank you for your acquisition."})

if __name__ == '__main__':
    app.run(debug=True, port=8000)
