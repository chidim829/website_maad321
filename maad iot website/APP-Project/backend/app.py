from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    print("Home route accessed")
    return render_template("index.html")

@app.route("/agriculture")
def agriculture():
    return render_template("agriculture.html")

@app.route("/energy")
def energy():
    return render_template("energy.html")

@app.route("/health")
def health():
    return render_template("health.html")

@app.route("/blog-agriculture")
def blog_agri():
    return render_template("blog_agriculture.html")

@app.route("/blog-energy")
def blog_energy():
    return render_template("blog_energy.html")

@app.route("/blog-health")
def blog_health():
    return render_template("blog_health.html")


# ================================
# 🔥 NEW CONTACT API (ADDED ONLY)
# ================================

@app.route("/contact", methods=["POST"])
def contact():
    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    message = data.get("message")

    # BASIC VALIDATION
    if not name or not email or not message:
        return jsonify({"error": "All fields are required"}), 400

    if len(name) < 3:
        return jsonify({"error": "Name too short"}), 400

    if "@" not in email:
        return jsonify({"error": "Invalid email"}), 400

    if len(message) < 10:
        return jsonify({"error": "Message too short"}), 400

    # 🔥 FOR NOW: PRINT (later you can store in DB)
    print("---- New Contact Message ----")
    print(f"Name: {name}")
    print(f"Email: {email}")
    print(f"Message: {message}")
    print("-----------------------------")

    return jsonify({"success": True}), 200


@app.route("/clientsfeedback")
def feedback():
    return render_template("clientsfeedback.html")


@app.route('/technologies')
def technologies():
    return render_template('technologies.html')


if __name__ == "__main__":
    app.run(debug=True)