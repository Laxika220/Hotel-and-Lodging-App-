import { useState } from "react";
import { Search, Clock, Users, Star, Leaf, Flame, ShoppingCart, Plus, Minus } from "lucide-react";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  prepTime: number;
  rating: number;
  dietary: string[];
  popular?: boolean;
}

const menuItems: MenuItem[] = [
  { id: 1, name: "Breakfast Combo", description: "Eggs, bacon, toast, coffee", price: 18, category: "Breakfast", image: "🍳", prepTime: 15, rating: 4.8, dietary: [], popular: true },
  { id: 2, name: "Avocado Toast", description: "Sourdough, avocado, poached egg", price: 14, category: "Breakfast", image: "🥑", prepTime: 10, rating: 4.6, dietary: ["Vegetarian"] },
  { id: 3, name: "Grilled Salmon", description: "Fresh salmon, vegetables, lemon", price: 32, category: "Main Course", image: "🐟", prepTime: 25, rating: 4.9, dietary: ["Gluten-Free"], popular: true },
  { id: 4, name: "Margherita Pizza", description: "Fresh mozzarella, basil, tomato", price: 22, category: "Main Course", image: "🍕", prepTime: 20, rating: 4.7, dietary: ["Vegetarian"] },
  { id: 5, name: "Caesar Salad", description: "Romaine, parmesan, croutons", price: 16, category: "Salads", image: "🥗", prepTime: 8, rating: 4.5, dietary: ["Vegetarian"] },
  { id: 6, name: "Chocolate Lava Cake", description: "Warm chocolate cake, vanilla ice cream", price: 12, category: "Desserts", image: "🍰", prepTime: 12, rating: 4.9, dietary: ["Vegetarian"], popular: true },
  { id: 7, name: "Wagyu Beef Steak", description: "Premium wagyu, truffle butter", price: 65, category: "Main Course", image: "🥩", prepTime: 30, rating: 5.0, dietary: ["Gluten-Free"] },
  { id: 8, name: "Fresh Juice", description: "Orange, apple, or mixed berry", price: 8, category: "Beverages", image: "🧃", prepTime: 5, rating: 4.4, dietary: ["Vegan", "Gluten-Free"] },
];

const tables = [
  { id: 1, number: 5, guests: 4, status: "ordering" },
  { id: 2, number: 8, guests: 2, status: "reserved" },
  { id: 3, number: 12, guests: 6, status: "ordering" },
];

export function RestaurantOrdering() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [selectedTable, setSelectedTable] = useState<number | null>(null);

  const categories = ["All", "Breakfast", "Main Course", "Salads", "Desserts", "Beverages"];

  const filteredItems = selectedCategory === "All"
    ? menuItems
    : menuItems.filter((item) => item.category === selectedCategory);

  const addToCart = (item: MenuItem) => {
    const existing = cart.find((c) => c.item.id === item.id);
    if (existing) {
      setCart(cart.map((c) => c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCart([...cart, { item, quantity: 1 }]);
    }
  };

  const updateQuantity = (itemId: number, change: number) => {
    setCart(cart.map((c) => {
      if (c.item.id === itemId) {
        const newQuantity = c.quantity + change;
        return newQuantity > 0 ? { ...c, quantity: newQuantity } : c;
      }
      return c;
    }).filter((c) => c.quantity > 0));
  };

  const cartTotal = cart.reduce((sum, c) => sum + c.item.price * c.quantity, 0);
  const estimatedTime = cart.reduce((max, c) => Math.max(max, c.item.prepTime), 0);

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Restaurant Ordering</h1>
          <p className="text-slate-600 mt-1">Digital menu and table reservations</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-white border border-slate-200 rounded-lg">
            <Clock className="w-4 h-4 inline mr-2 text-slate-600" />
            <span className="text-sm font-medium text-slate-900">Est. {estimatedTime} min</span>
          </div>
        </div>
      </div>

      {/* Table Selection */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="font-bold text-slate-900 mb-4">Active Tables</h3>
        <div className="flex gap-3">
          {tables.map((table) => (
            <button
              key={table.id}
              onClick={() => setSelectedTable(table.number)}
              className={`px-6 py-4 rounded-lg border-2 transition-all ${
                selectedTable === table.number
                  ? "border-amber-500 bg-amber-50 shadow-lg"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <p className="font-bold text-lg text-slate-900">Table {table.number}</p>
              <p className="text-sm text-slate-600 flex items-center gap-1">
                <Users className="w-3 h-3" />
                {table.guests} guests
              </p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Menu Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Category Filters */}
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                    selectedCategory === category
                      ? "bg-amber-500 text-white shadow-lg shadow-amber-500/30"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl p-5 border border-slate-200 hover:shadow-lg transition-all"
              >
                <div className="flex gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg flex items-center justify-center text-4xl flex-shrink-0">
                    {item.image}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-bold text-slate-900">{item.name}</h3>
                      {item.popular && (
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mb-2">{item.description}</p>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-medium text-slate-700">{item.rating}</span>
                      </div>
                      <span className="text-xs text-slate-500">•</span>
                      <span className="text-xs text-slate-600">{item.prepTime} min</span>
                    </div>
                    {item.dietary.length > 0 && (
                      <div className="flex gap-1 mb-2">
                        {item.dietary.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-md flex items-center gap-1">
                            <Leaf className="w-3 h-3" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-amber-600">${item.price}</span>
                      <button
                        onClick={() => addToCart(item)}
                        className="px-3 py-1 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all text-sm font-medium"
                      >
                        Add +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Cart */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-slate-200 sticky top-8">
            <div className="flex items-center gap-2 mb-4">
              <ShoppingCart className="w-5 h-5 text-amber-600" />
              <h3 className="font-bold text-lg text-slate-900">Current Order</h3>
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <ShoppingCart className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No items added yet</p>
              </div>
            ) : (
              <>
                <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
                  {cart.map((cartItem) => (
                    <div key={cartItem.item.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-sm text-slate-900">{cartItem.item.name}</p>
                        <p className="text-xs text-slate-600">${cartItem.item.price} each</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(cartItem.item.id, -1)}
                          className="w-6 h-6 bg-white border border-slate-300 rounded flex items-center justify-center hover:bg-slate-100"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-medium">{cartItem.quantity}</span>
                        <button
                          onClick={() => updateQuantity(cartItem.item.id, 1)}
                          className="w-6 h-6 bg-white border border-slate-300 rounded flex items-center justify-center hover:bg-slate-100"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-200 pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Subtotal:</span>
                    <span className="font-medium text-slate-900">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Tax (10%):</span>
                    <span className="font-medium text-slate-900">${(cartTotal * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-200">
                    <span className="font-bold text-slate-900">Total:</span>
                    <span className="text-xl font-bold text-amber-600">${(cartTotal * 1.1).toFixed(2)}</span>
                  </div>
                </div>

                <button
                  disabled={!selectedTable}
                  className={`w-full mt-4 py-3 rounded-lg font-medium transition-all ${
                    selectedTable
                      ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg shadow-amber-500/50 hover:shadow-xl"
                      : "bg-slate-200 text-slate-400 cursor-not-allowed"
                  }`}
                >
                  {selectedTable ? `Place Order - Table ${selectedTable}` : "Select a table first"}
                </button>
              </>
            )}
          </div>

          {/* Combo Suggestions */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-5 text-white">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="w-5 h-5" />
              <h3 className="font-bold">Combo Suggestion</h3>
            </div>
            <p className="text-sm text-green-100 mb-3">
              Add a Fresh Juice to your Breakfast Combo and save $3!
            </p>
            <button className="px-4 py-2 bg-white text-green-600 rounded-lg font-medium hover:bg-green-50 transition-all">
              Add Combo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
