import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

type ModalId = 'view-modal' | 'insert-modal' | 'update-modal' | 'delete-modal' | null;

const initialStock = [
  { sku: 'DEC-001', name: 'Modern Sofa — Charcoal Grey',   category: 'Sofa',    qty: 12, price: '$1,200', status: 'In Stock' },
  { sku: 'DEC-002', name: 'Dining Table — Solid Oak',       category: 'Table',   qty: 7,  price: '$850',   status: 'In Stock' },
  { sku: 'DEC-003', name: 'Comfort Chair — Beige',          category: 'Chair',   qty: 3,  price: '$420',   status: 'Low Stock' },
  { sku: 'DEC-004', name: 'King Bed Frame — Walnut',        category: 'Bed',     qty: 0,  price: '$2,200', status: 'Out of Stock' },
  { sku: 'DEC-005', name: 'Coffee Table — Tempered Glass',  category: 'Table',   qty: 15, price: '$300',   status: 'In Stock' },
  { sku: 'DEC-006', name: 'Bookshelf — Pine Wood',          category: 'Storage', qty: 2,  price: '$380',   status: 'Low Stock' },
  { sku: 'DEC-007', name: 'L-Shape Sofa — Cream',           category: 'Sofa',    qty: 5,  price: '$1,850', status: 'In Stock' },
  { sku: 'DEC-008', name: 'Bar Stool — Metal Frame',        category: 'Chair',   qty: 0,  price: '$180',   status: 'Out of Stock' },
];

const badgeClass: Record<string, string> = {
  'In Stock':     'badge badge-green',
  'Low Stock':    'badge badge-yellow',
  'Out of Stock': 'badge badge-red',
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeModal, setActiveModal] = useState<ModalId>(null);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const overlayRef = useRef<HTMLDivElement>(null);

  const openModal  = (id: ModalId) => setActiveModal(id);
  const closeModal = ()            => setActiveModal(null);

  const handleInsert = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Product saved to inventory!');
    closeModal();
  };
  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Stock record updated!');
    closeModal();
  };
  const handleDelete = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Product deleted from inventory.');
    closeModal();
  };

  const filtered = initialStock.filter(row => {
    const matchSearch = search === '' ||
      row.name.toLowerCase().includes(search.toLowerCase()) ||
      row.sku.toLowerCase().includes(search.toLowerCase()) ||
      row.category.toLowerCase().includes(search.toLowerCase());
    const matchCat    = catFilter    === '' || row.category === catFilter;
    const matchStatus = statusFilter === '' || row.status   === statusFilter;
    return matchSearch && matchCat && matchStatus;
  });

  const barData = {
    labels: ['Sofa', 'Table', 'Chair', 'Bed', 'Storage'],
    datasets: [{
      label: 'Products in Stock',
      data: [17, 22, 8, 5, 6],
      backgroundColor: ['#d4af37','#c9a227','#e0c15a','#b68d1e','#f0d878'],
      borderRadius: 8,
    }],
  };

  const doughnutData = {
    labels: ['In Stock', 'Low Stock', 'Out of Stock'],
    datasets: [{
      data: [35, 8, 5],
      backgroundColor: ['#22c55e','#facc15','#ef4444'],
      borderWidth: 0,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, ticks: { color: '#999' }, grid: { color: 'rgba(255,255,255,0.08)' } },
      x: { ticks: { color: '#999' }, grid: { display: false } },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' as const, labels: { color: '#999', padding: 20 } } },
  };

  return (
    <>
      <Navbar />

      <header>
        <h4>Admin Portal</h4>
        <h1>Stock <span className="accent">Management</span></h1>
        <p>Monitor inventory levels, manage products, and track stock performance in real time.</p>
        <div>
          <button className="lg-button" onClick={() => openModal('insert-modal')}>+ Add New Stock</button>
          <a className="link-button lg-button" href="/services">View Collection</a>
        </div>
      </header>

      <div className="stats-bar">
        <div>
          <div><h2>48</h2><p>Total Products</p></div>
          <div><h2>35</h2><p>In Stock</p></div>
          <div><h2>8</h2><p>Low Stock</p></div>
          <div><h2>5</h2><p>Out of Stock</p></div>
        </div>
      </div>

      <main className="page">
        <section>
          <h4>Inventory Control</h4>
          <h2>Stock Actions</h2>
          <p>Use the cards below to manage your furniture inventory database.</p>
        </section>

        <div className="dash-grid">
          <div className="dash-action-card" onClick={() => openModal('view-modal')}>
            <div className="icon">📊</div>
            <h3>View All Stock</h3>
            <p>Browse the complete inventory list with filters and search.</p>
            <button className="sm-button">Open Inventory</button>
          </div>
          <div className="dash-action-card" onClick={() => openModal('insert-modal')}>
            <div className="icon">+⊙</div>
            <h3>Insert New Stock</h3>
            <p>Add a new furniture product to the inventory database.</p>
            <button className="sm-button">Add Product</button>
          </div>
          <div className="dash-action-card" onClick={() => openModal('update-modal')}>
            <div className="icon">✎</div>
            <h3>Update Stock</h3>
            <p>Edit product details, price, quantity, or category.</p>
            <button className="sm-button border-button">Edit Record</button>
          </div>
          <div className="dash-action-card" onClick={() => openModal('delete-modal')}>
            <div className="icon">🗑</div>
            <h3>Delete Stock</h3>
            <p>Remove a product from the inventory permanently.</p>
            <button className="sm-button border-button btn-danger">Delete Record</button>
          </div>
        </div>

        <div className="chart-section">
          <h4>Analytics</h4>
          <h2>Stock Overview</h2>
          <p>Visual breakdown of inventory levels and category distribution.</p>
          <div className="chart-row">
            <div className="chart-col">
              <h3>Stock by Category</h3>
              <div className="chart-box"><Bar data={barData} options={chartOptions} /></div>
            </div>
            <div className="chart-col">
              <h3>Stock Status Distribution</h3>
              <div className="chart-box"><Doughnut data={doughnutData} options={doughnutOptions} /></div>
            </div>
          </div>
        </div>

        <div className="section-header">
          <div>
            <h4>Database Records</h4>
            <h2>Current Inventory</h2>
          </div>
          <button className="sm-button" onClick={() => openModal('insert-modal')}>+ Add Product</button>
        </div>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by name, SKU or category..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select value={catFilter} onChange={e => setCatFilter(e.target.value)}>
            <option value="">All Categories</option>
            <option>Sofa</option><option>Table</option><option>Chair</option>
            <option>Bed</option><option>Storage</option>
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="">All Status</option>
            <option>In Stock</option><option>Low Stock</option><option>Out of Stock</option>
          </select>
        </div>

        <div className="table-container">
          <table className="table-stock">
            <thead>
              <tr>
                <th>SKU</th><th>Product Name</th><th>Category</th>
                <th>Qty</th><th>Price</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(row => (
                <tr key={row.sku}>
                  <td>{row.sku}</td>
                  <td>{row.name}</td>
                  <td>{row.category}</td>
                  <td>{row.qty}</td>
                  <td className="accent">{row.price}</td>
                  <td><span className={badgeClass[row.status]}>{row.status}</span></td>
                  <td>
                    <button className="tiny-button" onClick={() => openModal('update-modal')}>Edit</button>
                    {' '}
                    <button className="tiny-button border-button btn-danger" onClick={() => openModal('delete-modal')}>Del</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="two-col">
          <div>
            <h4>Live Feed</h4>
            <h2>Recent Activity</h2>
            <div className="activity-list">
              <div className="activity-item"><div className="activity-dot green"></div><p>New stock added: <strong>L-Shape Sofa — Cream</strong> (x5)</p><span>2 min ago</span></div>
              <div className="activity-item"><div className="activity-dot gold"></div><p>Price updated: <strong>Dining Table — Solid Oak</strong> to $850</p><span>18 min ago</span></div>
              <div className="activity-item"><div className="activity-dot red"></div><p>Stock deleted: <strong>Vintage Armchair — Brown</strong></p><span>1 hr ago</span></div>
              <div className="activity-item"><div className="activity-dot blue"></div><p>Low stock alert: <strong>Comfort Chair — Beige</strong> (3 left)</p><span>3 hr ago</span></div>
              <div className="activity-item"><div className="activity-dot green"></div><p>Restock completed: <strong>Coffee Table — Glass</strong> (x15)</p><span>Yesterday</span></div>
            </div>
          </div>

          <div>
            <h4>Shortcuts</h4>
            <h2>Quick Links</h2>
            <div className="quick-links">
              <button className="sm-button" onClick={() => openModal('insert-modal')}>+ Add Product</button>
              <button className="sm-button border-button" onClick={() => openModal('view-modal')}>📊 View All</button>
              <button className="sm-button border-button" onClick={() => openModal('update-modal')}>✎ Edit Stock</button>
              <button className="sm-button border-button" onClick={() => navigate('/services')}>🛒 Collection</button>
              <button className="sm-button border-button" onClick={() => navigate('/contact')}>📞 Support</button>
              <button className="sm-button border-button" onClick={() => navigate('/')}>🏠 Home</button>
              <button className="sm-button border-button" onClick={() => navigate('/about')}>ℹ About</button>
              <button className="sm-button border-button" onClick={() => navigate('/login')}>🔒 Log Out</button>
            </div>
            <div className="alert-card alert-card-warning">
              <h3>⚠ Low Stock Alert</h3>
              <p>2 products are running low. Restock soon to avoid shortages.</p>
              <button className="sm-button border-button" onClick={() => setStatusFilter('Low Stock')}>View Low Stock</button>
            </div>
            <div className="alert-card alert-card-danger">
              <h3>🚫 Out of Stock</h3>
              <p>2 products are currently unavailable. Update inventory immediately.</p>
              <button className="sm-button border-button btn-danger" onClick={() => setStatusFilter('Out of Stock')}>View Out of Stock</button>
            </div>
          </div>
        </div>
      </main>

      <section>
        <h2>Ready to Grow Your Inventory?</h2>
        <p>Add new products, update prices, and keep your stock database up to date.</p>
        <button className="lg-button" onClick={() => openModal('insert-modal')}>+ Insert New Stock</button>
      </section>

      <Footer />

      {/* VIEW MODAL */}
      <div
        ref={overlayRef}
        className={`modal-overlay${activeModal === 'view-modal' ? ' open' : ''}`}
        onClick={e => { if (e.target === overlayRef.current) closeModal(); }}
      >
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <h2>📊 All Stock</h2>
          <p>Full inventory list.</p>
          <div className="table-container">
            <table className="table-stock-sm">
              <thead><tr><th>SKU</th><th>Product</th><th>Qty</th><th>Status</th></tr></thead>
              <tbody>
                {initialStock.map(row => (
                  <tr key={row.sku}>
                    <td>{row.sku}</td><td>{row.name.split(' — ')[0]}</td><td>{row.qty}</td>
                    <td><span className={badgeClass[row.status]}>{row.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="modal-actions">
            <button className="sm-button" onClick={() => { closeModal(); openModal('insert-modal'); }}>+ Add Product</button>
            <button className="sm-button border-button" onClick={closeModal}>Close</button>
          </div>
        </div>
      </div>

      {/* INSERT MODAL */}
      <div className={`modal-overlay${activeModal === 'insert-modal' ? ' open' : ''}`} onClick={e => { if ((e.target as HTMLElement).classList.contains('modal-overlay')) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <h2>+ Insert New Stock</h2>
          <p>Fill in the details below to add a new product to the inventory.</p>
          <form onSubmit={handleInsert}>
            <div><label>SKU / Product Code</label><input type="text" placeholder="e.g. DEC-009" required /></div>
            <div><label>Product Name</label><input type="text" placeholder="e.g. Velvet Armchair — Navy" required /></div>
            <div>
              <label>Category</label>
              <div className="select-container">
                <select required>
                  <option value="">Select category...</option>
                  <option>Sofa</option><option>Table</option><option>Chair</option>
                  <option>Bed</option><option>Storage</option><option>Other</option>
                </select>
              </div>
            </div>
            <div><label>Quantity</label><input type="number" placeholder="e.g. 10" min={0} required /></div>
            <div><label>Price (USD)</label><input type="number" placeholder="e.g. 599" min={0} step={0.01} required /></div>
            <div><label>Description (optional)</label><textarea placeholder="Brief product description..."></textarea></div>
            <button type="submit">Save to Inventory</button>
          </form>
        </div>
      </div>

      {/* UPDATE MODAL */}
      <div className={`modal-overlay${activeModal === 'update-modal' ? ' open' : ''}`} onClick={e => { if ((e.target as HTMLElement).classList.contains('modal-overlay')) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <h2>✎ Update Stock</h2>
          <p>Search for a product by SKU or name, then update its details.</p>
          <form onSubmit={handleUpdate}>
            <div><label>SKU / Product Code</label><input type="text" placeholder="e.g. DEC-003" required /></div>
            <div><label>Product Name</label><input type="text" placeholder="Updated name..." /></div>
            <div>
              <label>Category</label>
              <div className="select-container">
                <select>
                  <option value="">No change</option>
                  <option>Sofa</option><option>Table</option><option>Chair</option>
                  <option>Bed</option><option>Storage</option><option>Other</option>
                </select>
              </div>
            </div>
            <div><label>New Quantity</label><input type="number" placeholder="Updated quantity..." min={0} /></div>
            <div><label>New Price (USD)</label><input type="number" placeholder="Updated price..." min={0} step={0.01} /></div>
            <div className="form-actions">
              <button type="submit">Save Changes</button>
              <button type="button" className="border-button" onClick={closeModal}>Cancel</button>
            </div>
          </form>
        </div>
      </div>

      {/* DELETE MODAL */}
      <div className={`modal-overlay${activeModal === 'delete-modal' ? ' open' : ''}`} onClick={e => { if ((e.target as HTMLElement).classList.contains('modal-overlay')) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <h2>🗑 Delete Stock</h2>
          <p>Enter the SKU of the product to permanently remove. This action cannot be undone.</p>
          <form onSubmit={handleDelete}>
            <div><label>SKU / Product Code</label><input type="text" placeholder="e.g. DEC-004" required /></div>
            <div><label>Type DELETE to confirm</label><input type="text" placeholder="DELETE" required /></div>
            <div className="form-actions">
              <button type="submit" className="btn-danger-solid">Confirm Delete</button>
              <button type="button" className="border-button" onClick={closeModal}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
