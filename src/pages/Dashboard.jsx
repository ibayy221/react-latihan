import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Handle logout logic here
    console.log('Logout');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <div className="space-x-4">
            <button
              onClick={() => navigate('/produk')}
              className="hover:bg-blue-700 px-3 py-2 rounded transition"
            >
              Produk
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-blue-600 mb-2">Total Produk</h3>
            <p className="text-3xl font-bold text-gray-800">125</p>
            <p className="text-gray-600 mt-2">Produk aktif di toko</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-green-600 mb-2">Penjualan Hari Ini</h3>
            <p className="text-3xl font-bold text-gray-800">$4,250</p>
            <p className="text-gray-600 mt-2">Peningkatan 12% dari kemarin</p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-purple-600 mb-2">Pelanggan</h3>
            <p className="text-3xl font-bold text-gray-800">850</p>
            <p className="text-gray-600 mt-2">Total pelanggan terdaftar</p>
          </div>
        </div>

        {/* Chart Placeholder */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Statistik Bulanan</h2>
          <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
            <p className="text-gray-500">Grafik statistik akan ditampilkan di sini</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
