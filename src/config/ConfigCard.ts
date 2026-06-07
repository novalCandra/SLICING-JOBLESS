import type { typeCardJobs } from "../types/TypeCard"
import ImageFigma from "../assets/figma.jpg";
import ImageFacebook from "../assets/facebook.jpg";
import ImageVercel from "../assets/vercel.jpg";
export const ConfigDataCard: typeCardJobs[] = [
    {
        image_url: ImageFigma,
        title: "Front-End Developer",
        category: "Figma",
        description: "We are looking for an experienced front-end developer to join our team.",
        spanText: " Rust",
        textContent: "$70,000 - $90,000",
        style: "bg-[#001AFF] px-10 py-10 max-w-2xl space-y-8 rounded-2xl",
        styleHeading: "font-plusJakarta font-bold text-white",
        styleText: "font-plusJakarta text-white max-w-72"
    },
    {
        image_url: ImageFacebook,
        title: "Data Scientist",
        category: "Facebook",
        description: "We are seeking a data scientist to join our team.",
        spanText: "Python",
        textContent: "$100,000 - $130,000",
        style: "bg-[#F3F4F4] px-10 py-10 max-w-2xl space-y-8 rounded-2xl",
        styleHeading: "font-plusJakarta font-bold text-gray-400",
        styleText: "font-plusJakarta text-gray-500 max-w-72"
    },
    {
        image_url: ImageVercel,
        title: "Front-End Developer",
        category: "Figma",
        description: "We are seeking a technical writer to join our team.",
        spanText: "Documentation",
        textContent: "$60,000 - $80,000",
        style: "bg-[#F3F4F4] px-10 py-10 max-w-2xl space-y-8 rounded-2xl",
        styleHeading: "font-plusJakarta font-bold text-gray-400",
        styleText: "font-plusJakarta text-gray-500 max-w-72"
    },
]