import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { toast } from "sonner";
import {
  addToCart,
  deleteCartItem,
  getCarts,
  updateCartQuantity,
} from "@/services/cartServices";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [carts, setCarts] = useState([]);
  const [isCartLoading, setIsCartLoading] = useState(false);

  const fetchCarts = useCallback(async () => {
    if (!isAuthenticated) {
      setCarts([]);
      return;
    }

    setIsCartLoading(true);
    try {
      const data = await getCarts();
      setCarts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error mengambil data keranjang:", error);
    } finally {
      setIsCartLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCarts();
  }, [fetchCarts]);

  const handleAddItem = async (
    activityId,
    quantity = 1,
    title = "Aktivitas",
  ) => {
    await addToCart(activityId);

    const latestCarts = await getCarts();
    const matchedItem = latestCarts.find(
      (item) =>
        item.activityId === activityId || item.activity?.id === activityId,
    );

    if (quantity > 1 && matchedItem?.id) {
      const targetQuantity = Math.max(matchedItem.quantity || 1, quantity);
      await updateCartQuantity(matchedItem.id, targetQuantity);
    }
    await fetchCarts();
    toast.success(`${quantity} tiket "${title}" ditambahkan ke keranjang.`);
  };

  const handleUpdateItem = async (CartProvider, quantity) => {
    if (quantity < 1) return;
    await updateCartQuantity(CartProvider, quantity);
    await fetchCarts();
  };

  const handleRemoveItem = async (cartId) => {
    await deleteCartItem(cartId);
    await fetchCarts();
    toast.success("Item berhasil dihapus dari keranjang.");
  };

  const cartCount = carts.reduce(
    (total, item) => total + (Number(item.quantity) || 1),
    0,
  );

  return (
    <CartContext.Provider
      value={{
        carts,
        cartCount,
        isCartLoading,
        fetchCarts,
        addItem: handleAddItem,
        updateItem: handleUpdateItem,
        removeItem: handleRemoveItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

/**
 * Custom hook untuk mengakses state & fungsi keranjang belanja.
 */
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart harus digunakan di dalam <CartProvider>.");
  }
  return context;
}
