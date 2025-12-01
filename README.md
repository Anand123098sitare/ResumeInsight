# 🚀 ResumeInsight — AI-Powered Resume Analyzer

**ResumeInsight** is an **AI-driven full-stack application** that analyzes resumes, extracts structured information, and evaluates candidate–job fit using advanced NLP models.  
It performs **keyword extraction, NER, cosine similarity scoring**, and provides **actionable suggestions** to help users optimize their resumes for specific job descriptions.

---

## ✨ Features

- 📄 **PDF Resume Parsing** — Extracts skills, experience, education & projects  
- 🤖 **NLP Processing** — Uses spaCy / Transformer pipelines  
- 🎯 **Job Description Matching** — Cosine similarity–based relevance scoring  
- 🔍 **Keyword & Skill Extraction**  
- 🧠 **Named-Entity Recognition (NER)**  
- 💡 **Automated Suggestions** to improve JD match  
- 🌐 **Full-Stack Architecture** — Backend API + clean UI  
- ⚙️ **Modular & Scalable Backend** suitable for real-time analysis  

---

## 🛠 Tech Stack

### **Backend**
- Python  
- Flask / FastAPI  
- spaCy / HuggingFace Transformers  
- PyPDF2 / PDFMiner  
- Scikit-learn (TF-IDF + Cosine Similarity)

### **Frontend**
- HTML, CSS, JavaScript  
- Bootstrap / React (optional)

### **Database (Optional)**
- MongoDB / SQLite / PostgreSQL  

---

## 📂 Project Structure

```plaintext
ResumeInsight/
│
├── backend/
│   ├── app.py
│   ├── parser/
│   ├── nlp/
│   ├── utils/
│   └── models/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── samples/
│   └── sample_resume.pdf
│
└── README.md
```

---

## 🚀 How It Works

1. Upload a **PDF resume**.  
2. Resume text is extracted and cleaned.  
3. NLP pipeline identifies:
   - Skills  
   - Experience timeline  
   - Keywords  
   - Entities (roles, companies, tools, etc.)  
4. Enter or paste the **Job Description**.  
5. The system computes:
   - JD match score (cosine similarity)  
   - Missing keywords  
   - Strengths & weaknesses  
6. Detailed structured analysis is displayed in the UI.

---

## 🧪 Sample Output

- Extracted skills list  
- Job description match score  
- Missing keywords  
- Experience summary  
- Improvement suggestions  

---

## 📈 Future Enhancements

- GPT-powered resume rewriting  
- Support for DOCX & image-based resumes  
- Recruiter dashboard  
- Multi-language support  
- Export results as PDF  

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!  
Feel free to submit a PR or open an issue.

