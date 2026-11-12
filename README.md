<div align="center">

  <br />
  <p>
    <a href="https://github.com/SuryaPrakash-root/Portfolio"><img src="assets/readme-photo.png" alt="AI Portfolio Banner" width="100%"/></a>
  </p>
  <br />

  <h1>🔒 AI-Native Cybersecurity Portfolio 🤖✨</h1>
</div>

---

### **Badges**

<p align="center">
  <img src="https://img.shields.io/github/repo-size/SuryaPrakash-root/Portfolio?style=for-the-badge" alt="Repo Size">
  <img src="https://img.shields.io/github/license/SuryaPrakash-root/Portfolio?style=for-the-badge" alt="License">
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js"></a>
  <a href="https://vercel.com/"><img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Deployment"></a>
  <a href="https://opencode.ai/"><img src="https://img.shields.io/badge/OpenCode-000000?style=for-the-badge&logo=openai&logoColor=white" alt="OpenCode API"></a>
  <a href="https://github.com/SuryaPrakash-root/Portfolio/stargazers"><img src="https://img.shields.io/github/stars/SuryaPrakash-root/Portfolio?style=for-the-badge&color=ffd700" alt="Repo Stars"></a>
  <a href="https://github.com/SuryaPrakash-root/Portfolio/graphs/contributors"><img src="https://img.shields.io/github/contributors/SuryaPrakash-root/Portfolio?style=for-the-badge&color=ff69b4" alt="Contributors"></a>
</p>

---

### **About The Project** 💡

Traditional portfolios are static and one-dimensional. As a **Security Engineer** with 4+ years of experience in cybersecurity and AI/ML, I built this **AI-powered, interactive portfolio** to showcase my expertise in a unique way.

This project transforms the typical portfolio into a **dynamic, conversational experience**. Instead of making recruiters and collaborators scroll through endless text, my AI avatar engages in real-time conversations, answering questions about my security engineering background, projects, and technical expertise.

It's not just a portfolio—it's an intelligent representation of my professional journey in cybersecurity.

---

### **Features** ✨

*   **🗣️ Interactive AI Security Expert:** Engage with an AI that knows my cybersecurity background, from network security to threat detection and AI/ML applications.
*   **🧠 Context-Aware Responses:** The AI adapts its responses based on whether you're a recruiter, security professional, or fellow developer.
*   **🔒 Security-Focused:** Showcases 4+ years of hands-on experience with Fortigate, Sophos, Cisco, Aruba, and security automation.
*   **🎨 Modern UI/UX:** Built with Next.js, TailwindCSS, and Framer Motion for a sleek, responsive experience.
*   **🚀 Real Projects:** Features actual projects from my LinkedIn, including IoT security, AI/ML applications, and fraud detection systems.
*   **💬 Interactive Experience:** Ask about my security tools, threat detection experience, or AI/ML projects—get instant, personalized answers.

---

### **Tech Stack** 🛠️

| **Category**      | **Technology**                                                                                                        |
| ----------------- | --------------------------------------------------------------------------------------------------------------------- |
| **Frontend**      | [Next.js](https://nextjs.org/), [React](https://reactjs.org/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/) |
| **Backend**       | [Node.js](https://nodejs.org/), Next.js API Routes                                                                     |
| **AI & APIs**     | [OpenCode](https://opencode.ai/) (`mimo-v2.6-flash-free`), [GitHub API](https://docs.github.com/en/rest)      |
| **Deployment**    | [Vercel](https://vercel.com/)                                                                                         |
| **Package Manager**| [pnpm](https://pnpm.io/)                                                                                              |

---

### **My Expertise** 🔐

**Security Engineering:**
- Network Security (Fortigate, Sophos, Cisco, Aruba)
- Endpoint Protection & XDR
- Threat Detection & Analysis
- Malware Analysis
- Python Security Automation
- Linux System Hardening

**AI/ML for Cybersecurity:**
- Machine Learning for Threat Detection
- Anomaly Detection Systems
- Fraud Detection (Transaction Security)
- Deep Learning Applications
- Data Science & Analytics

---

### **Installation & Usage** 🚀

Want to get this project running on your local machine? Follow these simple steps.

#### **Prerequisites**
-   Node.js (v18 or higher)
-   pnpm package manager
-   OpenCode API key + org id (free-tier `mimo-v2.6-flash-free` model)

#### **Local Setup**

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/SuryaPrakash-root/Portfolio.git
    cd Portfolio
    ```

2.  **Install dependencies:**
    ```sh
    pnpm install
    ```

3.  **Set up your environment variables:**
    Create a `.env.local` file in the root of your project and add the following:
    ```env
    OPENCODE_BASE_URL="https://opencode.ai/inference/openai/v1"
    OPENCODE_MODEL="mimo-v2.6-flash-free"
    OPENCODE_API_KEY="your_opencode_api_key_here"
    OPENCODE_ORG_ID="your_opencode_org_id_here"
    NODE_ENV="development"
    ```
    *   The AI chat runs on OpenCode's free-tier `mimo-v2.6-flash-free` model
        (OpenAI-compatible endpoint) — it replaced Mistral AI, whose API key expired.
    *   Get your key and org id from the [OpenCode Console](https://opencode.ai/console/account#api-keys).
    *   `.env.local` is gitignored — never commit it.

4.  **Run the development server:**
    ```sh
    pnpm dev
    ```

5.  **Open your browser** and navigate to `http://localhost:3000`.

---

### **Customization** 🎨

This portfolio is designed to be easily customizable. Update the following files with your information:

- **Personal Info:** `src/components/presentation.tsx`, `src/components/contact.tsx`
- **AI Personality:** `src/app/api/chat/prompt.ts`
- **Projects:** `src/components/projects/Data.tsx`
- **Resume:** `src/components/resume.tsx`
- **Skills:** `src/components/skills.tsx`

See the [customization guide](docs/CUSTOMIZATION.md) for detailed instructions.

---

### **Contributing** 🤝

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1.  **Fork** the Project.
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the Branch (`git push origin feature/AmazingFeature`).
5.  Open a **Pull Request**.

Please feel free to open an issue if you find a bug or have a feature suggestion.

---

### **Roadmap** 🗺️

-   [x] AI-powered interactive chat
-   [x] LinkedIn project integration
-   [x] Cybersecurity-focused content
-   [x] Responsive design
-   [ ] Add security certifications section
-   [ ] Integrate CTF achievements
-   [ ] Add blog section for security writeups
-   [ ] Implement multilingual support

---

### **License** 📄

This project is open-sourced under the **MIT License**. See the [LICENSE](LICENSE) file for more information.

---

### **Contact & Links** 🔗

**SuryaPrakash K** - Security Engineer | AI/ML for Cybersecurity

<div align="center">

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/surya-prakash5522/)
&nbsp;
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/SuryaPrakash-root)
&nbsp;
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:Suryaprakash@zohomail.in)

</div>

---

### **Acknowledgments** 🙏

- Original template inspiration from the AI-native portfolio concept
- Built with modern web technologies and AI integration
- Designed for security professionals and tech recruiters

---

### **Tags**

`#AIPortfolio` `#Cybersecurity` `#SecurityEngineering` `#NextJS` `#React` `#AI` `#MachineLearning` `#NetworkSecurity` `#ThreatDetection` `#Portfolio` `#Vercel` `#OpenCode` `#WebDevelopment` `#InteractiveUI` `#InfoSec`
