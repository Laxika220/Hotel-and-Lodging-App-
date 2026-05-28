import { useEffect, useState, useRef } from "react";
import { Package, TrendingDown, AlertCircle, Plus, Sparkles, X, Loader2, Trash2, Edit3, Send, Bot, User } from "lucide-react";
import { api, InventoryItem } from "../../api";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

const statusConfig = (quantity: number) => {
  if (quantity === 0) return { label: "Out of Stock", color: "text-red-700", bgColor: "bg-red-100" };
  if (quantity <= 5) return { label: "Critical", color: "text-red-700", bgColor: "bg-red-100" };
  if (quantity <= 20) return { label: "Low Stock", color: "text-amber-700", bgColor: "bg-amber-100" };
  return { label: "In Stock", color: "text-green-700", bgColor: "bg-green-100" };
};

const emptyForm = { name: "", quantity: 0, price: 0, category: "" };

export function InventoryManagement() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<InventoryItem | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");

  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ role: string; content: string }[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const data = await api.inventory.getAll();
      setItems(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchItems(); }, []);

  const totalValue = items.reduce((s, i) => s + i.quantity * i.price, 0);
  const lowCount = items.filter((i) => i.quantity > 0 && i.quantity <= 20).length;
  const criticalCount = items.filter((i) => i.quantity <= 5).length;

  const filtered = items.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = async () => {
    try {
      if (editing) {
        await api.inventory.update(editing.id!, form);
      } else {
        await api.inventory.create(form);
      }
      setShowForm(false);
      setEditing(null);
      setForm(emptyForm);
      await fetchItems();
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleEdit = (item: InventoryItem) => {
    setEditing(item);
    setForm({ name: item.name, quantity: item.quantity, price: item.price, category: item.category });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await api.inventory.delete(id);
      await fetchItems();
    } catch (e: any) {
      setError(e.message);
    }
  };

  const openChat = () => {
    setShowChat(true);
    if (chatMessages.length === 0) {
      const welcome = items.length === 0
        ? "Welcome to the AI Inventory Assistant! Start by adding inventory items using the 'Add Item' button, then I can help analyze your stock."
        : `Hello! I'm your AI Inventory Assistant. I can see you have ${items.length} items in your inventory. Ask me anything about stock levels, reordering, categories, or waste management!`;
      setChatMessages([{ role: "assistant", content: welcome }]);
    }
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const sendMessage = async () => {
    const question = chatInput.trim();
    if (!question || chatLoading) return;
    setChatInput("");
    const updated = [...chatMessages, { role: "user", content: question }];
    setChatMessages(updated);
    setChatLoading(true);
    try {
      const res = await api.ai.chat(question, updated);
      setChatMessages((prev) => [...prev, { role: "assistant", content: res.answer }]);
    } catch (e: any) {
      setChatMessages((prev) => [...prev, { role: "assistant", content: `Error: ${e.message}` }]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const wasteData = [
    { month: "Jan", waste: 145 },
    { month: "Feb", waste: 132 },
    { month: "Mar", waste: 98 },
    { month: "Apr", waste: 87 },
    { month: "May", waste: 62 },
  ];

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Inventory Management</h1>
          <p className="text-slate-600 mt-1">Stock levels and AI-powered analysis</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={openChat}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:opacity-90 transition-all shadow-lg shadow-purple-500/30"
          >
            <Sparkles className="w-4 h-4" />
            AI Chat
          </button>
          <button
            onClick={() => { setEditing(null); setForm(emptyForm); setShowForm(true); }}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/30"
          >
            <Plus className="w-4 h-4" />
            Add Item
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Total Items</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">{items.length}</h3>
              <p className="text-xs text-slate-500 mt-1">Across all categories</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Inventory Value</p>
              <h3 className="text-3xl font-bold text-green-600 mt-2">${totalValue.toFixed(2)}</h3>
              <p className="text-xs text-slate-500 mt-1">Current stock value</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Low Stock Items</p>
              <h3 className="text-3xl font-bold text-amber-600 mt-2">{lowCount}</h3>
              <p className="text-xs text-slate-500 mt-1">Need reordering soon</p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Critical Stock</p>
              <h3 className="text-3xl font-bold text-red-600 mt-2">{criticalCount}</h3>
              <p className="text-xs text-slate-500 mt-1">Urgent reorder needed</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg text-slate-900">Stock Levels</h3>
            <div className="relative">
              <input
                type="text"
                placeholder="Search inventory..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-4 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Item</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Category</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Quantity</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Status</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Price/Unit</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Total Value</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="p-8 text-center text-slate-500">Loading...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={7} className="p-8 text-center text-slate-500">No items found</td></tr>
              ) : filtered.map((item) => {
                const cfg = statusConfig(item.quantity);
                return (
                  <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50 transition-all">
                    <td className="p-4 font-medium text-slate-900">{item.name}</td>
                    <td className="p-4 text-sm text-slate-600">{item.category}</td>
                    <td className="p-4 font-bold text-slate-900">{item.quantity}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${cfg.color} ${cfg.bgColor}`}>
                        {cfg.label}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-slate-600">${item.price.toFixed(2)}</td>
                    <td className="p-4 font-medium text-slate-900">${(item.quantity * item.price).toFixed(2)}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(item.id!)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Waste Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <h3 className="font-bold text-lg text-slate-900 mb-4">Waste Management Tracking</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={wasteData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Bar dataKey="waste" fill="#f59e0b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <TrendingDown className="w-5 h-5 text-green-600" />
              <span className="font-bold text-green-900">57% Reduction</span>
            </div>
            <p className="text-sm text-green-700">Waste reduced from 145kg to 62kg in 5 months</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <h3 className="font-bold text-lg text-slate-900 mb-4">Supplier Management</h3>
          <div className="space-y-3">
            {[
              { name: "Ocean Fresh Co.", items: 5, rating: 4.8, deliveries: "Weekly" },
              { name: "Green Farms", items: 12, rating: 4.6, deliveries: "Bi-weekly" },
              { name: "Dairy Delight", items: 8, rating: 4.9, deliveries: "Weekly" },
              { name: "Premium Meats Inc.", items: 6, rating: 4.7, deliveries: "Weekly" },
              { name: "Italian Imports", items: 4, rating: 4.5, deliveries: "Monthly" },
            ].map((supplier, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-slate-900">{supplier.name}</p>
                  <div className="flex items-center gap-1">
                    <span className="text-amber-500">★</span>
                    <span className="text-sm font-medium text-slate-700">{supplier.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>{supplier.items} items supplied</span>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">{supplier.deliveries}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg text-slate-900">{editing ? "Edit Item" : "Add Item"}</h3>
              <button onClick={() => { setShowForm(false); setEditing(null); }} className="p-2 hover:bg-slate-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Quantity</label>
                  <input type="number" min="0" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Price</label>
                  <input type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" />
                </div>
              </div>
              <button onClick={handleSave}
                className="w-full py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all font-medium">
                {editing ? "Update Item" : "Add Item"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Chat Modal */}
      {showChat && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-2xl mx-4 shadow-2xl max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">AI Inventory Assistant</h3>
                  <p className="text-xs text-slate-500">Ask anything about your inventory</p>
                </div>
              </div>
              <button onClick={() => setShowChat(false)} className="p-2 hover:bg-slate-100 rounded-lg transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === "user"
                        ? "bg-amber-500 text-white rounded-br-md"
                        : "bg-white border border-slate-200 text-slate-700 rounded-bl-md shadow-sm"
                    }`}
                  >
                    {msg.content}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}
              {chatLoading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                    <Loader2 className="w-5 h-5 text-purple-600 animate-spin" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="p-4 border-t border-slate-200 bg-white rounded-b-xl">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about stock levels, reordering, categories..."
                  disabled={chatLoading}
                  className="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:opacity-50"
                />
                <button
                  onClick={sendMessage}
                  disabled={chatLoading || !chatInput.trim()}
                  className="px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:opacity-90 transition-all disabled:opacity-50 shadow-lg shadow-purple-500/30"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
