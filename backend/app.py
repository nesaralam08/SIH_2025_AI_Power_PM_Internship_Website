from flask import Flask, request, jsonify
from job_recommender import recommend_jobs

app = Flask(__name__)

@app.route('/')
def home():
    return "Backend is working..."

@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.json

    preferred_role = data.get("preferred_role", "")
    skills = data.get("skills", "")
    experience = data.get("experience", "0")
    location = data.get("location", "")

    recommendations = recommend_jobs(preferred_role, skills, experience, location)
    return jsonify(recommendations)

if __name__ == "__main__":
    app.run(debug=True)
