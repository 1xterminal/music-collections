import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-4">
      <h1 className="text-9xl font-bold text-red-500 mb-4" style={{ textShadow: '0 0 15px rgba(239, 68, 68, 0.8)' }}>404</h1>
      <h2 className="text-4xl font-semibold mb-6 text-center">Halaman Tidak Ditemukan</h2>
      <p className="text-lg text-gray-300 mb-8 text-center max-w-md">
        Maaf, halaman yang Anda cari tidak ada. Mungkin Anda salah mengetik alamat atau halaman telah dipindahkan.
      </p>
      <Link href="/" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-xl font-medium transition duration-300 ease-in-out shadow-lg">
        Kembali ke Beranda
      </Link>
    </div>
  );
}
