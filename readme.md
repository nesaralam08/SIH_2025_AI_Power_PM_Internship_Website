# 🌐 PM Internship Recommendation Engine  

## 📌 Problem Statement  
The **PM Internship Scheme** receives applications from youth across India, including rural areas, tribal districts, urban slums, and remote colleges. Many of these candidates are **first-generation learners** with limited digital exposure and **no prior internship experience**.  

With **hundreds of internships** listed on the portal, it becomes difficult for such candidates to identify which ones match their **skills, interests, or aspirations**. This often leads to **misaligned applications** and **missed opportunities**.  

---

## 🎯 Objective  
Build a **lightweight AI-based recommendation engine** that suggests the **most relevant internships** to each candidate based on their **profile, academic background, interests, and location preferences**.  

The system should:  
- Be **simple, intuitive, and user-friendly**  
- Work well for **low digital literacy** users  
- Be **mobile-compatible**  
- Provide **3-5 personalized suggestions** instead of a long confusing list  
- Avoid complex or resource-intensive deployment  
- Be **easy to integrate** with the existing PM Internship Scheme portal  

---

## ✅ Expected Solution  
A functional prototype that:  
- Captures **basic candidate inputs** (education, skills, sector interests, location)  
- Uses a **rule-based or ML-light model** to suggest top internships  
- Has a **minimal, visual, and intuitive UI**  
- Can be accessed on **mobile devices** and adapted to **regional languages**  
- Displays recommendations in a **clear, user-friendly format** (cards or simple list)  

---

## 🛠️ Tech Stack  
- **Frontend:** HTML, CSS, JavaScript, React  
- **Backend:** Flask / Node.js  
- **Database:** MongoDB / SQLite  
- **AI/ML Model:** Rule-based filtering + ML-light (TF-IDF / Cosine Similarity / Decision Trees)  
- **Deployment:** Lightweight, easily integrable with existing systems  

---

## 🚀 Features  
- 🎓 Candidate profile form (Education, Skills, Interests, Location)  
- 🤖 Recommendation engine (3–5 best matches)  
- 📱 Mobile-friendly design  
- 🌍 Regional language adaptability  
- 🎨 Internship results shown as **cards** or **simple list** with apply links  

---

## 📊 Demo Data (Example Recommendations)  
```json
[
  {
    "title": "Data Analysis Intern",
    "sector": "Banking",
    "company": "State Bank of India",
    "skills": ["Excel", "SQL", "Python"],
    "location": "Kanpur",
    "action": "Apply Now"
  },
  {
    "title": "Web Development Intern",
    "sector": "IT",
    "company": "NIELIT Delhi",
    "skills": ["HTML", "CSS", "React"],
    "location": "New Delhi",
    "action": "Apply Now"
  }
]
