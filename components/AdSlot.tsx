'use client';

interface AdSlotProps {
  size?: 'banner' | 'sidebar' | 'rectangle';
}

export default function AdSlot({ size = 'banner' }: AdSlotProps) {
  const sizeClasses = {
    banner: 'h-24 md:h-32',
    sidebar: 'h-64 w-full',
    rectangle: 'h-56 w-full md:w-72',
  };

  return (
    <div className={`bg-gray-200 ${sizeClasses[size]} flex items-center justify-center border-2 border-dashed border-gray-400 rounded-lg`}>
      <div className="text-center p-4">
        <p className="text-gray-600 font-semibold mb-1">Advertisement Space</p>
        <p className="text-xs text-gray-500">
          This would display Google AdSense ads
        </p>
        <p className="text-xs text-gray-500 mt-2">
          Free tier users see ads • Premium members see no ads
        </p>
      </div>
    </div>
  );
}
