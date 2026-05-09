import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ProdukList() {
  const navigate = useNavigate();
  const [produk, setProduk] = useState([
    { id: 1, nama: 'Laptop Gaming', harga: 12999000, stok: 5 },
    { id: 2, nama: 'Monitor 27" 4K', harga: 3999000, stok: 8 },
    { id: 3, nama: 'Keyboard Mechanical', harga: 899000, stok: 15 },
    { id: 4, nama: 'Mouse Gaming', harga: 499000, stok: 20 },
    { id: 5, nama: 'Headset Wireless', harga: 1299000, stok: 10 },
    { id: 6, nama: 'Webcam HD', harga: 299000, stok: 12 },
  ]);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white shadow-lg">
        <div className="px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Daftar Produk</h1>
          <div className="space-x-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="hover:bg-blue-700 px-3 py-2 rounded transition"
            >
              Dashboard
            </button>
            <button
              onClick={() => navigate('/login')}
              className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="px-6 py-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Produk Tersedia</h2>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            + Tambah Produk
          </button>
        </div>

        {/* Product Table */}
        <div className="bg-white rounded-lg shadow-md overflow-x-auto">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left whitespace-nowrap">No</th>
                <th className="px-6 py-3 text-left whitespace-nowrap">Nama Produk</th>
                <th className="px-6 py-3 text-left whitespace-nowrap">Harga</th>
                <th className="px-6 py-3 text-left whitespace-nowrap">Stok</th>
                <th className="px-6 py-3 text-center whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {produk.map((item, index) => (
                <tr
                  key={item.id}
                  className={`border-t ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  } hover:bg-blue-50 transition`}
                >
                  <td className="px-6 py-4 text-gray-700">{index + 1}</td>
                  <td className="px-6 py-4 font-semibold text-gray-800">
                    {item.nama}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-green-600 font-semibold">
                      Rp {item.harga.toLocaleString('id-ID')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold inline-block ${
                        item.stok > 10
                          ? 'bg-green-100 text-green-800'
                          : item.stok > 5
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {item.stok} unit
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 justify-center">
                      <button className="bg-blue-500 text-white px-3 py-1 text-sm rounded hover:bg-blue-600 transition">
                        Edit
                      </button>
                      <button className="bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600 transition">
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ProdukList;
