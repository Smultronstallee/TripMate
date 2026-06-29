import { Link } from "react-router-dom";

interface TripHotCardProps {
  imageUrl: string;
  name: string;
  description: string;
}

const TripHotCard = ({ imageUrl, name, description }: TripHotCardProps) => {
  return (
    <div className="relative h-full rounded-xl overflow-hidden group cursor-pointer shadow-lg">
      <img src={imageUrl} alt={name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6 text-white">
        <h6 className="font-bold text-base drop-shadow-md">{name}</h6>
        <p className="text-base mt-1 mb-4 drop-shadow-md max-w-xs">{description}</p>
        <Link to={`/explore/${name.toLowerCase().replace(/ /g, '-')}`} className="bg-white text-text-primary font-semibold px-5 py-2.5 rounded-full text-base hover:bg-primary hover:text-white ransition-colors duration-300">
          Khám phá ngay
        </Link>
      </div>
    </div>
  );
};

export default TripHotCard;