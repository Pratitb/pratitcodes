import TechPill from "./TechPill";

interface CardProps {
    screenshot?: string;
    name?: string;
    pills?: string[];
    url?: string;
    github?: string
}

const Card: React.FC<CardProps> = ({ screenshot, name, pills, url, github }) => {
    return (
        <div className="card">
            {/* IMAGE */}
            <img src={screenshot} alt="" className="rounded-lg" />

            <div className="mt-3">
                {/* TITLE */}
                <p className="title">{name}</p>

                {/* PILLS */}
                <div className="pillWrap">
                    {pills?.map((pill: string, index: number) => (
                        <TechPill key={index} label={pill} />
                    ))}
                </div>

                {/* LINKS */}
                <div className="linksWrap">
                    <a href={url} target="_blank" className="link">live demo in new tab</a>
                    <a href={github} target="_blank" className="link">github link</a>
                </div>
            </div>
        </div>
    );
};


export default Card