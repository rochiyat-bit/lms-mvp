import Link from 'next/link';
import Image from 'next/image';

interface CourseCardProps {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  duration: number;
  level: string;
}

export default function CourseCard({
  id,
  title,
  description,
  thumbnail,
  duration,
  level,
}: CourseCardProps) {
  const levelColors = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800',
  };

  return (
    <Link href={`/courses/${id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
        <div className="relative h-48 w-full">
          <Image
            src={thumbnail}
            alt={title}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-semibold text-gray-800 line-clamp-2">
              {title}
            </h3>
          </div>
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {description}
          </p>
          <div className="flex justify-between items-center">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                levelColors[level as keyof typeof levelColors] || levelColors.beginner
              }`}
            >
              {level}
            </span>
            <span className="text-gray-500 text-sm">{duration} mins</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
