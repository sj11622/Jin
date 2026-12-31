import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActiveOrder,
  AppView,
  CartItem,
  Category,
  DeliveryAddress,
  DeliveryStep,
  MenuItem,
  SelectedOption,
  Store,
} from './types/delivery';
import {
  DUMMY_ADDRESSES,
  INITIAL_USER_POINTS,
  MOCK_COUPONS,
  MOCK_STORES,
} from './data/mockData';
import {
  buildCartItemKey,
  calculateUnitPrice,
  formatOrderTime,
  formatPrice,
  generateOrderNumber,
} from './utils/format';
import { HomeView } from './components/HomeView';
import { StoreDetailView } from './components/StoreDetailView';
import { MenuOptionModal } from './components/MenuOptionModal';
import { ConfirmReplaceModal } from './components/ConfirmReplaceModal';
import { CartView } from './components/CartView';
import {
  DELIVERY_STEPS,
  DeliveryStatusView,
} from './components/DeliveryStatusView';

interface PendingCartAddition {
  store: Store;
  menu: MenuItem;
  selectedOptions: SelectedOption[];
  quantity: number;
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category>('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAddress, setSelectedAddress] = useState<DeliveryAddress>(
    DUMMY_ADDRESSES[0]
  );

  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null);
  const [selectedMenu, setSelectedMenu] = useState<MenuItem | null>(null);

  const [cartStoreId, setCartStoreId] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [pendingAddition, setPendingAddition] =
    useState<PendingCartAddition | null>(null);

  const [selectedCouponId, setSelectedCouponId] = useState<string | null>(null);
  const [userPoints, setUserPoints] = useState<number>(INITIAL_USER_POINTS);
  const [pointsInput, setPointsInput] = useState<number>(0);

  const [activeOrder, setActiveOrder] = useState<ActiveOrder | null>(null);
  const [deliveryStep, setDeliveryStep] = useState<DeliveryStep>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2000);
  }, []);

  const selectedStore = useMemo(
    () => MOCK_STORES.find((s) => s.id === selectedStoreId) ?? null,
    [selectedStoreId]
  );

  const cartStore = useMemo(
    () => MOCK_STORES.find((s) => s.id === cartStoreId) ?? null,
    [cartStoreId]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  const commitAddToCart = useCallback(
    (
      store: Store,
      menu: MenuItem,
      selectedOptions: SelectedOption[],
      quantity: number,
      replaceExisting: boolean
    ) => {
      const key = buildCartItemKey(menu.id, selectedOptions);
      const unitPrice = calculateUnitPrice(menu.price, selectedOptions);
      const newItem: CartItem = {
        key,
        storeId: store.id,
        storeName: store.name,
        menuId: menu.id,
        menuName: menu.name,
        basePrice: menu.price,
        quantity,
        selectedOptions,
        unitPrice,
      };

      if (replaceExisting) {
        setCartStoreId(store.id);
        setCartItems([newItem]);
        setSelectedCouponId(null);
        setPointsInput(0);
      } else {
        setCartStoreId(store.id);
        setCartItems((prev) => {
          const existing = prev.find((item) => item.key === key);
          if (existing) {
            return prev.map((item) =>
              item.key === key
                ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
                : item
            );
          }
          return [...prev, newItem];
        });
      }

      setSelectedMenu(null);
      setPendingAddition(null);
      showToast('장바구니에 담았어요');
    },
    [showToast]
  );

  const handleRequestAddToCart = useCallback(
    (selectedOptions: SelectedOption[], quantity: number) => {
      if (!selectedStore || !selectedMenu) return;

      if (cartItems.length > 0 && cartStoreId && cartStoreId !== selectedStore.id) {
        setPendingAddition({
          store: selectedStore,
          menu: selectedMenu,
          selectedOptions,
          quantity,
        });
        return;
      }

      commitAddToCart(selectedStore, selectedMenu, selectedOptions, quantity, false);
    },
    [selectedStore, selectedMenu, cartItems.length, cartStoreId, commitAddToCart]
  );

  const handleUpdateQuantity = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.key === key
          ? { ...item, quantity: Math.min(20, Math.max(1, item.quantity + delta)) }
          : item
      )
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCartItems((prev) => {
      const next = prev.filter((item) => item.key !== key);
      if (next.length === 0) {
        setCartStoreId(null);
        setSelectedCouponId(null);
        setPointsInput(0);
      }
      return next;
    });
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
    setCartStoreId(null);
    setSelectedCouponId(null);
    setPointsInput(0);
  }, []);

  const handleCheckout = useCallback(
    (summary: {
      subtotal: number;
      deliveryFee: number;
      couponTitle: string | null;
      couponDiscount: number;
      pointsUsed: number;
      finalTotal: number;
    }) => {
      if (!cartStore || cartItems.length === 0) return;

      const order: ActiveOrder = {
        orderNumber: generateOrderNumber(),
        storeId: cartStore.id,
        storeName: cartStore.name,
        storeImage: cartStore.imageUrl,
        address: `${selectedAddress.label} · ${selectedAddress.detail}`,
        items: cartItems,
        subtotal: summary.subtotal,
        deliveryFee: summary.deliveryFee,
        couponTitle: summary.couponTitle,
        couponDiscount: summary.couponDiscount,
        pointsUsed: summary.pointsUsed,
        finalTotal: summary.finalTotal,
        estimatedMinutes: `${cartStore.deliveryTimeMin}~${cartStore.deliveryTimeMax}분`,
        createdAt: formatOrderTime(new Date()),
      };

      setUserPoints((prev) => Math.max(0, prev - summary.pointsUsed));
      setActiveOrder(order);
      setDeliveryStep(0);
      setCartItems([]);
      setCartStoreId(null);
      setSelectedCouponId(null);
      setPointsInput(0);
      setView('delivery');
      window.scrollTo({ top: 0 });
    },
    [cartStore, cartItems, selectedAddress]
  );

  const handleAdvanceDeliveryStep = useCallback(() => {
    setDeliveryStep((prev) => (prev < 3 ? ((prev + 1) as DeliveryStep) : prev));
  }, []);

  useEffect(() => {
    if (!activeOrder || deliveryStep >= 3) return;
    const timer = window.setTimeout(() => {
      setDeliveryStep((prev) => (prev < 3 ? ((prev + 1) as DeliveryStep) : prev));
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [activeOrder, deliveryStep]);

  const handleOpenStore = useCallback((store: Store) => {
    setSelectedStoreId(store.id);
    setView('store');
    window.scrollTo({ top: 0 });
  }, []);

  const handleGoHome = useCallback(() => {
    setView('home');
    setSelectedMenu(null);
    window.scrollTo({ top: 0 });
  }, []);

  const handleBackFromCart = useCallback(() => {
    if (selectedStore) {
      setView('store');
    } else {
      setView('home');
    }
    window.scrollTo({ top: 0 });
  }, [selectedStore]);

  const showFloatingCartBar =
    cartCount > 0 && (view === 'home' || view === 'store');

  return (
    <div className="min-h-screen bg-neutral-100 sm:py-0">
      <div className="relative mx-auto flex min-h-screen w-full max-w-md flex-col bg-white shadow-[0_12px_48px_-12px_rgba(17,24,39,0.14)]">
        {view === 'home' && (
          <HomeView
            stores={MOCK_STORES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onChangeSearch={setSearchQuery}
            selectedAddress={selectedAddress}
            addresses={DUMMY_ADDRESSES}
            onSelectAddress={setSelectedAddress}
            cartCount={cartCount}
            onOpenCart={() => {
              setView('cart');
              window.scrollTo({ top: 0 });
            }}
            onSelectStore={handleOpenStore}
            userPoints={userPoints}
            hasActiveOrder={activeOrder !== null}
            onOpenDeliveryStatus={() => {
              setView('delivery');
              window.scrollTo({ top: 0 });
            }}
            deliveryStepLabel={DELIVERY_STEPS[deliveryStep].label}
          />
        )}

        {view === 'store' && selectedStore && (
          <StoreDetailView
            store={selectedStore}
            cartCount={cartCount}
            onBack={handleGoHome}
            onOpenCart={() => {
              setView('cart');
              window.scrollTo({ top: 0 });
            }}
            onSelectMenu={setSelectedMenu}
          />
        )}

        {view === 'cart' && (
          <CartView
            store={cartStore}
            items={cartItems}
            address={selectedAddress}
            coupons={MOCK_COUPONS}
            selectedCouponId={selectedCouponId}
            onSelectCoupon={setSelectedCouponId}
            userPoints={userPoints}
            pointsInput={pointsInput}
            onChangePoints={setPointsInput}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onBack={handleBackFromCart}
            onAddMoreFromStore={() => {
              if (cartStore) {
                setSelectedStoreId(cartStore.id);
                setView('store');
              } else {
                setView('home');
              }
              window.scrollTo({ top: 0 });
            }}
            onCheckout={handleCheckout}
          />
        )}

        {view === 'delivery' && activeOrder && (
          <DeliveryStatusView
            order={activeOrder}
            step={deliveryStep}
            onAdvanceStep={handleAdvanceDeliveryStep}
            onGoHome={handleGoHome}
          />
        )}

        {/* Fixed bottom cart bar */}
        {showFloatingCartBar && (
          <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 bg-gradient-to-t from-white via-white/95 to-transparent px-4 pb-5 pt-4">
            <button
              type="button"
              onClick={() => {
                setView('cart');
                window.scrollTo({ top: 0 });
              }}
              className="flex h-[54px] w-full items-center justify-between rounded-xl bg-[#EA580C] px-4 text-white shadow-lg shadow-orange-600/20 transition-all hover:bg-[#C2410C] active:scale-[0.99]"
            >
              <span className="tabular-nums flex h-6 min-w-[24px] items-center justify-center rounded-md bg-white/20 px-1.5 text-[13px] font-bold">
                {cartCount}
              </span>
              <span className="text-[15px] font-bold">장바구니 보기</span>
              <span className="tabular-nums text-[15px] font-bold">
                {formatPrice(cartSubtotal)}
              </span>
            </button>
          </div>
        )}

        {/* Subtle toast notification */}
        {toastMessage && (
          <div
            className="animate-fade-in pointer-events-none fixed bottom-24 left-1/2 z-[70] -translate-x-1/2 rounded-xl bg-neutral-900/92 px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg"
            role="status"
            aria-live="polite"
          >
            {toastMessage}
          </div>
        )}

        {/* Menu Option Modal */}
        {selectedStore && selectedMenu && (
          <MenuOptionModal
            store={selectedStore}
            menu={selectedMenu}
            onClose={() => setSelectedMenu(null)}
            onAddToCart={handleRequestAddToCart}
          />
        )}

        {/* Store conflict confirmation dialog */}
        {pendingAddition && cartStore && (
          <ConfirmReplaceModal
            currentStoreName={cartStore.name}
            newStoreName={pendingAddition.store.name}
            onCancel={() => setPendingAddition(null)}
            onConfirm={() =>
              commitAddToCart(
                pendingAddition.store,
                pendingAddition.menu,
                pendingAddition.selectedOptions,
                pendingAddition.quantity,
                true
              )
            }
          />
        )}
      </div>
    </div>
  );
}
