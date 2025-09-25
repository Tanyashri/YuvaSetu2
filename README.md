# YuvaSetu Connect

YuvaSetu Connect is a prototype application built for the SIH Internal Hackathon. It aims to bridge the gap between students and employers through an intelligent, AI-powered platform. The app features role-based access for students, employers, and administrators, an AI allocation engine for job matching, and a personalized upskilling roadmap generator for students.

## Core Features

-   **AI Allocation Engine**: A rule-based system matches students to jobs based on skill overlap. It includes an admin feedback loop where an LLM refines the matching rules based on administrative input.
-   **Role-Based Access**: Separate, secure dashboards for Students, Employers, and Admins.
-   **End-to-End Application Workflow**: Students apply for jobs, the AI suggests top candidates to employers, employers shortlist candidates, and admins monitor the entire process.
-   **AI Roadmap Generator**: Students can generate a personalized learning roadmap with links to free resources (Coursera, YouTube, etc.) to acquire skills for their desired job roles.
-   **Mock Data**: The application is pre-populated with mock data to simulate a real-world environment for demonstration purposes.

## Tech Stack

-   **Framework**: Next.js (App Router)
-   **Styling**: Tailwind CSS with shadcn/ui
-   **AI/LLM Integration**: Genkit
-   **Language**: TypeScript

## Getting Started

### Prerequisites

-   Node.js (v18 or later)
-   npm or yarn

### Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd yuvasetu-connect
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env.local` file in the root of the project and add your Genkit/Google AI API key.
    ```
    GOOGLE_API_KEY=your_google_ai_api_key
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

    The application will be available at [http://localhost:9002](http://localhost:9002).

## Demo Flow & Mock Data

The app is pre-populated with mock users. Use the following credentials to explore different roles:

### 1. Student Role

-   **Email**: `student@test.com`
-   **Password**: `password`

**Workflow:**
1.  Log in with the student credentials.
2.  You will be redirected to the student dashboard.
3.  Browse the list of available jobs. Each card shows the job title, company, and required skills.
4.  Click the "Apply" button to apply for a job. A confirmation toast will appear.
5.  View the status of your applications under the "My Applications" section.
6.  Navigate to the "Roadmap" page using the header link.
7.  Enter your current skills and a desired job role (e.g., "Frontend Developer").
8.  Click "Generate Roadmap" to let the AI create a personalized learning plan for you, complete with links to free educational resources.

### 2. Employer Role

-   **Email**: `employer@test.com`
-   **Password**: `password`

**Workflow:**
1.  Log in with the employer credentials.
2.  The employer dashboard displays jobs posted by your company.
3.  For each job, you'll see a list of student applicants.
4.  The **AI Allocation Engine** automatically scores and suggests the most suitable candidates, marked with a "✨ AI Suggested" badge.
5.  Review each candidate's skills.
6.  Click "Shortlist" or "Reject" to manage the application pipeline. The student's application status will update accordingly.

### 3. Admin Role

-   **Email**: `admin@test.com`
-   **Password**: `password`

**Workflow:**
1.  Log in with the admin credentials.
2.  The admin dashboard provides a high-level overview of all job applications in the system.
3.  Monitor the status of each application (`Applied`, `Suggested`, `Shortlisted`, `Rejected`).
4.  The "AI Ruleset Control" section demonstrates the **Admin Feedback Loop**.
5.  Review the `Current Ruleset`, which is a simplified string representing the AI's matching logic.
6.  Provide qualitative feedback in the text area (e.g., "The matching is too lenient, prioritize candidates with more than 70% skill match").
7.  Click "Adjust Ruleset". The backend LLM will process your feedback and generate an `Adjusted Ruleset`. This simulates how an administrator can fine-tune the AI's behavior over time.

## AI Logic Explained

### AI Allocation Engine

The current matching logic is a simple, rule-based algorithm designed for this prototype:

1.  **Scoring**: When an employer views applicants for a job, each student is assigned a score:
    `score = (number of matching skills / number of required skills)`
2.  **Suggestion**: If a student's score exceeds a predefined threshold (e.g., `0.5`), they are marked as "✨ AI Suggested".

The **Admin Feedback Loop** simulates how this logic can be improved. The admin's natural language feedback is sent to an LLM, which is prompted to "update" the ruleset string. In a production environment, this new ruleset would be parsed and applied to the matching algorithm.

### AI Roadmap Generator

This feature uses an LLM to act as a career coach.
1.  The student provides their `currentSkills` and `desiredJobRole`.
2.  This input is sent to a prompt-engineered LLM.
3.  The prompt instructs the AI to generate a step-by-step upskilling plan, including specific topics to learn and links to high-quality, free resources from platforms like Coursera, YouTube, GeeksforGeeks, and Kaggle.
