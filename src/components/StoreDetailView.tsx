import { ArrowLeft, ChevronRight, ShoppingBag, Star } from 'lucide-react';
import { MenuItem, Store } from '../types/delivery';
import { formatNumber, formatPrice } from '../utils/format';
import { FoodImage } from './FoodImage';

interface StoreDetailViewProps {
  store: Store;
  cartCount: number;
  onBack: () => void;
  onOpenCart: () => void;
  onSelectMenu: (menu: MenuItem) => void;
}

export function StoreDetailView({
  store,
  cartCount,
  onBack,
  onOpenCart,
  onSelectMenu,
}: StoreDetailViewProps) {
  return (
    <div className="animate-view-enter flex min-h-full flex-col bg-white pb-28">
      {/* Top sticky bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-neutral-100 bg-white/95 px-2 backdrop-blur-md">
        <button
          type="button"
          onClick={onBack}
          className="flex h-11 w-11 items-center justify-center rounded-full text-neutral-900 transition-colors hover:bg-neutral-100"
          aria-label="뒤로 가기"
        >
          <ArrowLeft className="h-[22px] w-[22px] stroke-[2]" />
        </button>

        <h1 className="truncate px-2 text-[15px] font-bold text-neutral-900">
          {store.name}
        </h1>

        <button
          type="button"
          onClick={onOpenCart}
          className="relative flex h-11 w-11 items-center justify-center rounded-full text-neutral-900 transition-colors hover:bg-neutral-100"
          aria-label={`장바구니 열기 (${cartCount}개 담김)`}
        >
          <ShoppingBag className="h-[21px] w-[21px] stroke-[1.9]" />
          {cartCount > 0 && (
            <span className="tabular-nums absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#EA580C] px-1 text-[10px] font-bold text-white">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      {/* Hero photo */}
      <div className="bg-neutral-100">
        <FoodImage
          src={store.imageUrl}
          alt={store.name}
          className="aspect-[16/9] w-full"
        />
      </div>

      {/* Store overview */}
      <section className="px-4 pb-6 pt-5">
        <p className="text-[12px] font-semibold text-[#EA580C]">{store.category}</p>
        <h2 className="mt-1 text-[22px] font-bold tracking-tight text-neutral-900">
          {store.name}
        </h2>
        <p className="mt-1.5 text-[14px] leading-relaxed text-neutral-600">
          {store.tagline}
        </p>

        <div className="tabular-nums mt-4 flex items-center gap-2 text-[13px] text-neutral-700">
          <span className="inline-flex items-center gap-1 font-bold text-neutral-900">
            <Star className="h-4 w-4 fill-[#EA580C] text-[#EA580C]" />
            {store.rating.toFixed(1)}
          </span>
          <span className="text-neutral-500">
            리뷰 {formatNumber(store.reviewCount)}개
          </span>
          <span aria-hidden="true" className="text-neutral-300">
            ·
          </span>
          <span>
            {store.deliveryTimeMin}~{store.deliveryTimeMax}분 도착
          </span>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-neutral-100 pt-4 text-[13px]">
          <div>
            <dt className="text-neutral-500">최소주문금액</dt>
            <dd className="tabular-nums mt-0.5 font-semibold text-neutral-900">
              {formatPrice(store.minOrderAmount)}
            </dd>
          </div>
          <div>
            <dt className="text-neutral-500">배달팁</dt>
            <dd className="tabular-nums mt-0.5 font-semibold text-neutral-900">
              {formatPrice(store.deliveryFee)}
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="text-neutral-500">가게 위치</dt>
            <dd className="mt-0.5 font-medium text-neutral-800">{store.address}</dd>
          </div>
        </dl>
      </section>

      <div className="h-2 bg-neutral-100" />

      {/* Menu list */}
      <section className="px-4 pt-5">
        <div className="flex items-baseline justify-between pb-2">
          <h3 className="text-[17px] font-bold tracking-tight text-neutral-900">
            전체 메뉴
          </h3>
          <span className="tabular-nums text-[12px] text-neutral-500">
            {store.menus.length}개
          </span>
        </div>

        <div className="divide-y divide-neutral-100">
          {store.menus.map((menu) => (
            <button
              key={menu.id}
              type="button"
              onClick={() => onSelectMenu(menu)}
              className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:bg-neutral-50/70 active:bg-neutral-100/70"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="truncate text-[15px] font-bold text-neutral-900">
                    {menu.name}
                  </h4>
                  {menu.isPopular && (
                    <span className="shrink-0 text-[11px] font-bold text-[#EA580C]">
                      인기
                    </span>
                  )}
                </div>
                <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-neutral-500">
                  {menu.description}
                </p>
                <p className="tabular-nums mt-2 text-[15px] font-bold text-neutral-900">
                  {formatPrice(menu.price)}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-neutral-300" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
