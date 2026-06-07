import type { typeCardJobs } from "../types/TypeCard"
export default function Card({ image_url, title, category, description, spanText, textContent, style, styleText, styleHeading }: typeCardJobs) {
    return (
        <>
            <div className={style}>
                <div className="flex md:flex-row">
                    <img src={image_url} alt="image data" className="rounded-lg" />
                    <div className="flex md:flex-col pl-3">
                        <h1 className={styleHeading}>{title}</h1>
                        <p className={styleText}>{category}</p>
                    </div>
                </div>
                <p className={styleText}>
                    {description}
                </p>
                <hr className="text-white" />
                <div className="flex flex-row sm:flex-none justify-between items-center space-x-3">
                    <span className="px-5 py-2 bg-blue-600 text-white rounded-2xl">
                        {spanText}
                    </span>
                    <span className={styleText}>{textContent}</span>
                </div>
            </div>
        </>
    )
}
