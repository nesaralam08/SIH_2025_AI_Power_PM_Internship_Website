import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
csv_path = "/media/alam/Data/LEARNING/PM_Internship/backend/static/assets/InternshipData.csv"

def recommend_jobs(preferred_role, skills, experience, location):
    # -----------------------------
    # Step 1: Load Dataset
    # -----------------------------
    df = pd.read_csv(csv_path)

    # Keep only useful columns
    df = df[["Job Title", "Job Experience Required", "Key Skills", "Location"]].dropna()

    # Convert to string (cleanup)
    df["Job Title"] = df["Job Title"].astype(str)
    df["Key Skills"] = df["Key Skills"].astype(str)
    df["Location"] = df["Location"].astype(str)
    df["Job Experience Required"] = df["Job Experience Required"].astype(str)

    # -----------------------------
    # Step 2: Create User Profile Text
    # -----------------------------
    user_text = (
        preferred_role + " " +
        skills + " " +
        str(experience) + " years " +
        location
    )

    # -----------------------------
    # Step 3: Combine Job Fields
    # -----------------------------
    df["combined"] = (
        df["Job Title"] + " " +
        df["Key Skills"] + " " +
        df["Job Experience Required"] + " " +
        df["Location"]
    )

    # -----------------------------
    # Step 4: TF-IDF Vectorization
    # -----------------------------
    vectorizer = TfidfVectorizer(stop_words="english")
    tfidf_matrix = vectorizer.fit_transform(df["combined"].tolist() + [user_text])

    # Compute cosine similarity
    cosine_sim = cosine_similarity(tfidf_matrix[-1], tfidf_matrix[:-1])
    df["similarity"] = cosine_sim.flatten()

    # -----------------------------
    # Step 5: Return Top Matches
    # -----------------------------
    top_matches = df.sort_values(by="similarity", ascending=False).head(5)

    recommendations = []
    for _, row in top_matches.iterrows():
        recommendations.append({
            "Job Title": row["Job Title"],
            "Key Skills": row["Key Skills"],
            "Experience Required": row["Job Experience Required"],
            "Location": row["Location"],
            "Match Score": round(row["similarity"], 2)
        })

    return recommendations
res = recommend_jobs("Data Analyst","Python, SQL, Excel, Data Visualization","2","Banglore")
print(res)