// Mock data for the Tattoo Studio Portfolio
import p3 from '../assets/p3.jpg';
import p4 from '../assets/p4.jpg';
import p5 from '../assets/p5.jpg';
import p6 from '../assets/p6.jpg';
import p7 from '../assets/p7.jpg';
import p8 from '../assets/p8.jpg';
import p9 from '../assets/p9.jpg';
import p10 from '../assets/p10.jpg';
import p11 from '../assets/p11.jpg';
import p12 from '../assets/p12.jpg';
import p13 from '../assets/p13.jpg';
import p14 from '../assets/p14.jpg';
import p15 from '../assets/p15.jpg';

export const artists = [
    {
        id: 1,
        name: "Girishankar",
        specialization: "Realism & Portrait",
        profileImg: p3,
        instagram: "https://www.instagram.com/marcus_steel_art"
    },
    {
        id: 2,
        name: "Luna Vega",
        specialization: "Geometric & Mandala",
        profileImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
        instagram: "https://www.instagram.com/luna.vega.tattoos"
    }
];

export const portfolio = [
    {
        id: 1,
        category: "Realism",
        imageUrl: p4,
        artistId: 1,
        storyDescription: "A powerful tribute to a client's grandfather, capturing the wisdom in his eyes and the stories etched in every wrinkle. This photorealistic portrait took 12 hours across three sessions, using fine-line techniques to achieve depth and emotion."
    },
    {
        id: 2,
        category: "Geometric",
        imageUrl: p5,
        artistId: 2,
        storyDescription: "Sacred geometry meets personal transformation. This mandala represents the client's journey through meditation and self-discovery. Each layer symbolizes a different phase of their spiritual awakening, creating a harmonious balance of symmetry and meaning."
    },
    {
        id: 3,
        category: "Portrait",
        imageUrl: p7,
        artistId: 1,
        storyDescription: "A memorial piece honoring a beloved pet who crossed the rainbow bridge. The hyperrealistic detail captures not just the physical likeness, but the soul and spirit that made this companion so special to their family."
    },
    {
        id: 4,
        category: "Maori",
        imageUrl: p9,
        artistId: 3,
        storyDescription: "Traditional Polynesian tribal art telling the story of the client's ancestral lineage. Each pattern and curve represents family heritage, strength, and the warrior spirit passed down through generations."
    },
    {
        id: 5,
        category: "Geometric",
        imageUrl: p6,
        artistId: 2,
        storyDescription: "A mesmerizing blend of sacred geometry and dotwork, this sleeve represents the interconnectedness of all things. The client wanted a design that reflected their belief in universal energy and cosmic balance."
    },
    {
        id: 6,
        category: "Realism",
        imageUrl: p10,
        artistId: 1,
        storyDescription: "Nature's fierce beauty captured in ink. This wolf portrait symbolizes loyalty, family, and the wild spirit within. The intricate fur detail and piercing gaze took 15 hours to perfect."
    },
    {
        id: 7,
        category: "Portrait",
        imageUrl: p8,
        artistId: 1,
        storyDescription: "A tribute to a musical icon who inspired the client's life journey. This black and grey portrait captures the essence and charisma that made this artist legendary."
    },
    {
        id: 8,
        category: "Maori",
        imageUrl: p11,
        artistId: 3,
        storyDescription: "Bold tribal patterns flowing across the chest, representing protection, courage, and ancestral pride. This design honors the client's Pacific Islander heritage."
    },
    {
        id: 9,
        category: "Geometric",
        imageUrl: p12,
        artistId: 2,
        storyDescription: "Minimalist geometric shapes creating maximum impact. This design represents the client's philosophy of finding beauty in simplicity and order in chaos."
    },
    {
        id: 10,
        category: "Realism",
        imageUrl: p13,
        artistId: 1,
        storyDescription: "A stunning rose in full bloom, symbolizing love, passion, and new beginnings. The photorealistic shading and petal detail make this flower appear almost three-dimensional."
    },
    {
        id: 11,
        category: "Portrait",
        imageUrl: p14,
        artistId: 1,
        storyDescription: "A powerful portrait of a warrior goddess, representing the client's inner strength and resilience through life's battles. The fierce expression and intricate details tell a story of triumph."
    },
    {
        id: 12,
        category: "Geometric",
        imageUrl: p15,
        artistId: 2,
        storyDescription: "A full sleeve of interconnected geometric patterns, each section representing a different chapter of the client's life. The seamless flow creates a cohesive narrative of personal growth."
    }
];

export const testimonials = [
    {
        id: 1,
        name: "Sarah Mitchell",
        text: "Marcus transformed my vision into reality. The attention to detail in my portrait tattoo is absolutely breathtaking. I get compliments every single day!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
    },
    {
        id: 2,
        name: "David Chen",
        text: "Luna's geometric work is pure art. She understood exactly what I wanted and created something even better than I imagined. The studio is clean, professional, and the vibe is amazing.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
        id: 3,
        name: "Mia Rodriguez",
        text: "Best tattoo experience ever! Kai's traditional work is incredible. He took the time to explain the cultural significance and made sure every detail was perfect.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
    },
    {
        id: 4,
        name: "James Wilson",
        text: "I've gotten tattoos at many studios, but this place is on another level. The artists are true professionals, and the results speak for themselves. Highly recommend!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
    }
];

export const cities = [
    {
        id: 1,
        name: "New York",
        address: "123 Ink Street, Manhattan, NY 10001",
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&h=400&fit=crop"
    },
    {
        id: 2,
        name: "Los Angeles",
        address: "456 Tattoo Blvd, Hollywood, CA 90028",
        image: "https://images.unsplash.com/photo-1534190239940-9ba8944ea261?w=600&h=400&fit=crop"
    },
    {
        id: 3,
        name: "Miami",
        address: "789 Art Avenue, South Beach, FL 33139",
        image: "https://images.unsplash.com/photo-1506966953602-c20cc11f75e3?w=600&h=400&fit=crop"
    },
    {
        id: 4,
        name: "Chicago",
        address: "321 Design Drive, Downtown, IL 60601",
        image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&h=400&fit=crop"
    }
];
