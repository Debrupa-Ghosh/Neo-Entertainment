import { Music } from 'lucide-react';

export default function ArtistsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Artists</h1>
        <p className="text-gray-500 text-sm mt-1">Manage all artists and performances.</p>
      </div>
      <div className="bg-white rounded-xl p-12 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-4">
          <Music size={28} className="text-purple-600" />
        </div>
        <h2 className="text-lg font-semibold text-gray-800">Artists Management</h2>
        <p className="text-sm text-gray-500 mt-2 max-w-md">
          This section will allow you to manage artist profiles, track performances, and handle artist applications.
        </p>
      </div>
    </div>
  );
}
