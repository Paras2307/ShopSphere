import React, { useEffect, useState } from 'react';
import { FiPlus, FiTrash2, FiUpload } from 'react-icons/fi';
import { getProducts, createProduct, deleteProduct } from '../../services/productService';
import { formatCurrency, getProductImage, getCategoryName, getErrorMessage } from '../../utils/helpers';
import Button from '../../components/Button/Button';
import Modal from '../../components/Modal/Modal';
import Loader from '../../components/Loader/Loader';
import { toast } from 'react-toastify';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageFile, setImageFile] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Electronics',
    stock: '10',
    description: '',
    image: '',
  });

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts({ pageSize: 50 });
      setProducts(Array.isArray(data) ? data : data.products || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id);
        toast.success('Product deleted from MongoDB & Cloudinary');
        fetchProducts();
      } catch (err) {
        toast.error(getErrorMessage(err));
      }
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const payload = new FormData();
      payload.append('name', formData.name);
      payload.append('price', Number(formData.price));
      payload.append('category', formData.category);
      payload.append('stock', Number(formData.stock));
      payload.append('description', formData.description);
      if (imageFile) {
        payload.append('images', imageFile);
      } else if (formData.image) {
        payload.append('image', formData.image);
      }

      await createProduct(payload);
      toast.success('Product saved to MongoDB & Cloudinary!');
      setIsModalOpen(false);
      setImageFile(null);
      setFormData({
        name: '',
        price: '',
        category: 'Electronics',
        stock: '10',
        description: '',
        image: '',
      });
      fetchProducts();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Manage Products</h1>
          <p className="text-xs text-slate-500 mt-1">Add or remove inventory products (stored in MongoDB & Cloudinary)</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="py-2.5 text-xs gap-2">
          <FiPlus /> Add New Product
        </Button>
      </div>

      {loading ? (
        <Loader text="Loading store products..." />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-4">Product Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((product) => {
                  const stockCount = product.stock ?? product.countInStock ?? 0;
                  return (
                    <tr key={product._id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-4 font-semibold text-slate-900 flex items-center gap-3">
                        <img
                          src={getProductImage(product)}
                          alt={product.name}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 bg-slate-100"
                        />
                        <span>{product.name}</span>
                      </td>
                      <td className="p-4 text-slate-600">{getCategoryName(product.category)}</td>
                      <td className="p-4 font-bold text-blue-600">{formatCurrency(product.price)}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                          stockCount > 0 ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}>
                          {stockCount} items
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Form for Creating Product */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Product">
        <form onSubmit={handleCreateProduct} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Product Title</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Price ($)</label>
              <input
                type="number"
                step="0.01"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Stock Quantity</label>
              <input
                type="number"
                required
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500"
            >
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Home">Home</option>
              <option value="Sports">Sports</option>
              <option value="Beauty">Beauty</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Product Image (Uploads to Cloudinary)</label>
            <label className="flex items-center gap-2 px-3.5 py-2.5 bg-slate-50 border border-dashed border-slate-300 rounded-xl text-xs text-slate-600 cursor-pointer hover:border-blue-500">
              <FiUpload className="w-4 h-4 text-blue-600" />
              <span>{imageFile ? imageFile.name : 'Choose image file (jpg, png, webp)'}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Or Image URL (Optional)</label>
            <input
              type="url"
              placeholder="https://..."
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
            <textarea
              rows="3"
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500"
            ></textarea>
          </div>

          <Button type="submit" loading={submitting} className="w-full py-2.5 text-xs">
            Save Product
          </Button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminProducts;
