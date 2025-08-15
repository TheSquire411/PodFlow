# **App Name**: Podflow

## Core Features:

- AI Content Generation: Generates AI-suggested clips from podcast episodes using Vertex AI's Speech-to-Text and Gemini APIs; also, generates show notes and blog post drafts. Uses a tool to decide when to incorporate this information.
- Interactive Transcript: Provides an interactive transcript view, allowing users to correct text and visualize AI-suggested clips, designed for intuitive editing and refinement.
- Episode Upload: Enables users to upload podcast episodes easily via a drag-and-drop interface with progress updates, integrating seamlessly with Firebase Cloud Storage.
- Secure Data Management: Manages user authentication using Firebase Authentication and securely stores podcast and user data in Firestore.
- Subscription Handling: Connects to Stripe for subscription management, updating user roles and plan details in Firestore based on Stripe webhook events.
- Dashboard: Displays a dashboard listing the user's episodes with their status, updated in real-time via Firestore updates, ensuring users always see the latest information.
- Automated Processing: Executes server-side logic via Cloud Functions to process uploaded files, transcribe speech, and update database status, orchestrating backend workflows.

## Style Guidelines:

- Primary color: Strong purple (#9D4EDD) to represent creativity, innovation, and the power of AI-driven solutions.
- Background color: Light gray (#F0F0F5) for a clean, modern interface that keeps the focus on content.
- Accent color: Vibrant blue (#560A86) to highlight interactive elements and call-to-action buttons.
- Headline font: 'Space Grotesk' (sans-serif) for a techy, scientific feel that aligns with the AI-powered functionality; Body font: 'Inter' (sans-serif) for a neutral and modern look suitable for longer text.
- Use minimalist, line-based icons to represent different actions and content types, ensuring a clean and intuitive user experience.
- Employ a grid-based layout for a structured and responsive design, ensuring content is well-organized and accessible on various devices.
- Incorporate subtle transitions and animations to enhance user engagement, such as smooth loading indicators and dynamic updates upon AI processing completion.