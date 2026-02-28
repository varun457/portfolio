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
                title: "AI Image Generator",
                description: "A full-stack application using Stable Diffusion to generate high-quality images from text descriptions. Features user authentication and a gallery of generations.",
                tech_stack: ["React", "FastAPI", "Python", "Supabase"],
                github_link: "https://github.com/varun/ai-image-gen",
                live_link: "https://ai-image-gen.demo.com",
                image_url: null,
                tags: ["AI/ML", "Full Stack"]
            },
            {
                id: 2,
                title: "E-Commerce Analytics Dashboard",
                description: "A comprehensive dashboard for e-commerce store owners to track sales, manage inventory, and view customer demographics using interactive charts.",
                tech_stack: ["React", "Chart.js", "Node.js", "PostgreSQL"],
                github_link: "https://github.com/varun/ecommerce-dashboard",
                live_link: null,
                image_url: null,
                tags: ["Data Viz", "Frontend"]
            },
            {
                id: 3,
                title: "Secure Chat Application",
                description: "End-to-end encrypted real-time chat application featuring group chats, file sharing, and message persistence.",
                tech_stack: ["Next.js", "Socket.io", "MongoDB", "WebRTC"],
                github_link: "https://github.com/varun/secure-chat",
                live_link: "https://secure-chat.demo.com",
                image_url: null,
                tags: ["Real-time", "Security"]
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
