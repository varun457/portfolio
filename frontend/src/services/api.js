import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_URL,
});

export const getProjects = async () => {
    try {
        const response = await api.get('/projects/');
        return response.data;
    } catch (error) {
        console.error('Error fetching projects:', error);
        // Returning dummy data as a fallback to ensure portfolio works even without backend
        return [
            {
                id: 1,
                title: "FINTRIX",
                description: "An AI-powered financial management assistant designed to help users track transactions, analyze spending patterns, and receive intelligent financial insights. Features machine learning-based anomaly detection and personalized spending alerts.",
                tech_stack: ["React", "Python", "Machine Learning", "TensorFlow"],
                github_link: "https://github.com/varun/fintrix",
                live_link: null,
                image_url: null,
                tags: ["AI/ML", "Finance"]
            },
            {
                id: 2,
                title: "Civic Issue Reporting System",
                description: "A web-based platform enabling citizens to report local infrastructure and civic issues with real-time tracking of resolution status. Implements location-based categorization, automated status updates, and transparency mechanisms to improve government response efficiency.",
                tech_stack: ["React", "Node.js", "MongoDB", "Google Maps API"],
                github_link: "https://github.com/varun/civic-issues",
                live_link: null,
                image_url: null,
                tags: ["Civic Tech", "Full Stack"]
            },
            {
                id: 3,
                title: "MIRAGE",
                description: "A custom-built conversational AI chatbot designed for intelligent dialogue and problem-solving. Features natural language processing capabilities, context awareness, and seamless integration with web applications for enhanced user support.",
                tech_stack: ["React", "Python", "NLP", "WebSocket"],
                github_link: "https://github.com/varun/mirage-chatbot",
                live_link: null,
                image_url: null,
                tags: ["AI/NLP", "Chatbot"]
            }
        ];
    }
};

export const submitContact = async (data) => {
    try {
        const response = await api.post('/contact/', data);
        return response.data;
    } catch (error) {
        console.error('Error submitting contact form:', error);
        throw error;
    }
};

export default api;
