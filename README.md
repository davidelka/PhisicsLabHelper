# Physics Lab Report Builder

A web-based tool for students to build physics lab reports with AI-powered feedback.

## Prerequisites

- Python 3.8+
- pip (Python package manager)
- A Gemini API Key

## Setup

1.  **Install Dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

2.  **Environment Variables:**
    Ensure you have a `.env` file in the root directory with your Gemini API key:
    ```
    GEMINI_API_KEY=your_api_key_here
    ```

## Running the Application

1.  **Start the Flask Server:**
    ```bash
    python3 app.py
    ```

2.  **Access the App:**
    Open your web browser and navigate to:
    [http://localhost:5000](http://localhost:5000)

## Features

- **Step-by-Step Builder:** Guided process for Title, Objectives, Description, Results, Conclusions, and Reflection.
- **AI Feedback:** Real-time feedback on each section using Gemini API.
- **Save/Load:** Reports are saved to the server (`saved_reports/`) and can be reloaded later.
- **Teacher View:** View a history of student attempts and AI feedback.
