import { useMemo, useState } from 'react';
import {
  ChevronDown,
  MapPin,
  Search,
  ShoppingBag,
  Star,
  X,
  Check,
  Clock,
} from 'lucide-react';
import { Category, DeliveryAddress, Store } from '../types/delivery';
import { CATEGORIES } from '../data/mockData';
import { formatNumber, formatPrice } from '../utils/format';
import { FoodImage } from './FoodImage';

interface HomeViewProps {
  stores: Store[];
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
  searchQuery: string;
  onChangeSearch: (query: string) => void;
  selectedAddress: DeliveryAddress;
  addresses: DeliveryAddress[];
  onSelectAddress: (address: DeliveryAddress) => void;
  cartCount: number;
  onOpenCart: () => void;
  onSelectStore: (store: Store) => void;
  userPoints: number;
  hasActiveOrder: boolean;
  onOpenDeliveryStatus: () => void;
  deliveryStepLabel: string;
}

export function HomeView({
  stores,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onChangeSearch,
  selectedAddress,
  addresses,
  onSelectAddress,
  cartCount,
  onOpenCart,
  onSelectStore,
  userPoints,
  hasActiveOrder,
  onOpenDeliveryStatus,
  deliveryStepLabel,
}: HomeViewProps) {
  const [addressModalOpen, setAddressModalOpen] = useState(false);

  const filteredStores = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return stores
      .filter((store) => {
        if (selectedCategory !== '전체' && store.category !== selectedCategory) {
          return false;
        }
        if (!query) return true;

        const matchesStoreName = store.name.toLowerCase().includes(query);
        const matchesCategory = store.category.toLowerCase().includes(query);
        const matchesMenu = store.menus.some(
          (menu) =>
            menu.name.toLowerCase().includes(query) ||
            menu.description.toLowerCase().includes(query)
        );
        return matchesStoreName || matchesCategory || matchesMenu;
      })
      .map((store) => {
        if (!query) return { store, matchedMenus: [] as string[] };
        const matchedMenus = store.menus
          .filter((menu) => menu.name.toLowerCase().includes(query))
          .map((menu) => menu.name);
        return { store, matchedMenus };
      });
  }, [stores, selectedCategory, searchQuery]);

  const handleResetFilters = () => {
    onSelectCategory('전체');
    onChangeSearch('');
  };

  return (
    <div className="flex min-h-full flex-col bg-white pb-24">
      {/* Top sticky header */}
      <header className="sticky top-0 z-30 border-b border-neutral-100 bg-white/95 backdrop-blur-md">
        <div className="flex items-center justify-between px-4 py-2.5">
          <button
            type="button"
            onClick={() => setAddressModalOpen(true)}
            className="flex min-h-[44px] min-w-0 flex-1 items-center gap-1.5 text-left transition-opacity hover:opacity-80 active:opacity-60"
            aria-label="배달 주소 변경"
          >
            <MapPin className="h-[18px] w-[18px] shrink-0 text-[#EA580C]" />
            <span className="truncate text-[15px] font-bold tracking-tight text-neutral-900">
              {selectedAddress.detail}
            </span>
            <ChevronDown className="h-4 w-4 shrink-0 text-neutral-500" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-neutral-900 transition-colors hover:bg-neutral-100 active:bg-neutral-200"
            aria-label={`장바구니 열기 (${cartCount}개 담김)`}
          >
            <ShoppingBag className="h-[21px] w-[21px] stroke-[1.9]" />
            {cartCount > 0 && (
              <span className="tabular-nums absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#EA580C] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Search bar */}
        <div className="px-4 pb-3">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3.5 h-[17px] w-[17px] text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onChangeSearch(e.target.value)}
              placeholder="가게명이나 메뉴를 검색해보세요"
              className="h-11 w-full rounded-xl bg-neutral-100 pl-10 pr-10 text-[14px] text-neutral-900 placeholder:text-neutral-400 focus:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onChangeSearch('')}
                className="absolute right-1.5 flex h-8 w-8 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-200 hover:text-neutral-700"
                aria-label="검색어 지우기"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category filter tabs */}
        <nav
          className="no-scrollbar flex items-center gap-1 overflow-x-auto px-4 pb-3"
          aria-label="음식 카테고리"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3.5 text-[13px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#EA580C] text-white'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200/70 hover:text-neutral-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Active order quick banner */}
      {hasActiveOrder && (
        <div className="px-4 pt-4">
          <button
            type="button"
            onClick={onOpenDeliveryStatus}
            className="flex w-full items-center justify-between rounded-xl bg-neutral-900 px-4 py-3.5 text-left text-white transition-transform active:scale-[0.99]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <Clock className="h-5 w-5 shrink-0 text-[#EA580C]" />
              <div className="min-w-0">
                <p className="text-[12px] text-neutral-300">진행 중인 주문</p>
                <p className="truncate text-[14px] font-semibold">{deliveryStepLabel}</p>
              </div>
            </div>
            <span className="shrink-0 whitespace-nowrap text-[13px] font-medium text-[#EA580C]">
              현황 보기
            </span>
          </button>
        </div>
      )}

      {/* Subtle summary row */}
      <div className="flex items-center justify-between px-4 pb-3 pt-5">
        <h1 className="text-[18px] font-bold tracking-tight text-neutral-900">
          {selectedCategory === '전체' ? '주변 인기 가게' : selectedCategory}
        </h1>
        <p className="tabular-nums text-[12px] font-medium text-neutral-500">
          {filteredStores.length}곳 · 포인트 {formatNumber(userPoints)}P
        </p>
      </div>

      {/* Store card list */}
      <main className="flex-1 px-4">
        {filteredStores.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-neutral-100 bg-neutral-50 px-6 py-16 text-center">
            <Search className="h-8 w-8 text-neutral-300" />
            <p className="mt-3 text-[15px] font-semibold text-neutral-800">
              조건에 맞는 가게가 없어요
            </p>
            <p className="mt-1 text-[13px] text-neutral-500">
              다른 검색어나 카테고리로 다시 찾아보세요.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 min-h-[42px] rounded-xl bg-neutral-900 px-5 text-[13px] font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              전체 가게 보기
            </button>
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-neutral-100">
            {filteredStores.map(({ store, matchedMenus }) => (
              <article key={store.id} className="py-4 first:pt-1">
                <button
                  type="button"
                  onClick={() => onSelectStore(store)}
                  className="group block w-full text-left active:opacity-90"
                >
                  <div className="overflow-hidden rounded-2xl bg-neutral-100">
                    <FoodImage
                      src={store.imageUrl}
                      alt={store.name}
                      className="aspect-[16/9] w-full transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="mt-3 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="truncate text-[17px] font-bold tracking-tight text-neutral-900">
                        {store.name}
                      </h2>
                      <span className="shrink-0 whitespace-nowrap text-[12px] font-medium text-neutral-500">
                        {store.category}
                      </span>
                    </div>

                    <div className="tabular-nums flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[13px] text-neutral-700">
                      <span className="inline-flex items-center gap-1 font-semibold text-neutral-900">
                        <Star className="h-3.5 w-3.5 fill-[#EA580C] text-[#EA580C]" />
                        {store.rating.toFixed(1)}
                      </span>
                      <span className="text-neutral-400">
                        ({formatNumber(store.reviewCount)})
                      </span>
                      <span aria-hidden="true" className="text-neutral-300">
                        ·
                      </span>
                      <span>
                        {store.deliveryTimeMin}~{store.deliveryTimeMax}분
                      </span>
                    </div>

                    <p className="tabular-nums text-[13px] text-neutral-500">
                      최소주문 {formatPrice(store.minOrderAmount)}
                      <span aria-hidden="true" className="mx-1.5 text-neutral-300">
                        ·
                      </span>
                      배달팁 {formatPrice(store.deliveryFee)}
                    </p>

                    {matchedMenus.length > 0 && (
                      <p className="pt-1 text-[12px] font-medium text-[#EA580C]">
                        일치 메뉴: {matchedMenus.join(', ')}
                      </p>
                    )}
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Address selection sheet */}
      {addressModalOpen && (
        <div
          className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-[1px]"
          onClick={() => setAddressModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="배달 주소 선택"
        >
          <div
            className="animate-sheet-up w-full max-w-md rounded-t-3xl bg-white px-5 pb-8 pt-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-neutral-200" />
            <div className="flex items-center justify-between pb-3">
              <h2 className="text-[17px] font-bold text-neutral-900">
                배달 주소 선택
              </h2>
              <button
                type="button"
                onClick={() => setAddressModalOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100"
                aria-label="닫기"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="divide-y divide-neutral-100">
              {addresses.map((addr) => {
                const isSelected = addr.id === selectedAddress.id;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => {
                      onSelectAddress(addr);
                      setAddressModalOpen(false);
                    }}
                    className="flex min-h-[60px] w-full items-center justify-between gap-3 py-3 text-left transition-colors hover:bg-neutral-50"
                  >
                    <div className="min-w-0">
                      <p className="text-[14px] font-bold text-neutral-900">
                        {addr.label}
                      </p>
                      <p className="mt-0.5 truncate text-[13px] text-neutral-500">
                        {addr.detail}
                      </p>
                    </div>
                    {isSelected && (
                      <Check className="h-5 w-5 shrink-0 text-[#EA580C]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
