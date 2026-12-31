import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  TicketPercent,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, Coupon, DeliveryAddress, Store } from '../types/delivery';
import {
  calculateCouponDiscount,
  formatNumber,
  formatPrice,
  isCouponEligible,
} from '../utils/format';

interface CartViewProps {
  store: Store | null;
  items: CartItem[];
  address: DeliveryAddress;
  coupons: Coupon[];
  selectedCouponId: string | null;
  onSelectCoupon: (couponId: string | null) => void;
  userPoints: number;
  pointsInput: number;
  onChangePoints: (points: number) => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onBack: () => void;
  onAddMoreFromStore: () => void;
  onCheckout: (summary: {
    subtotal: number;
    deliveryFee: number;
    couponTitle: string | null;
    couponDiscount: number;
    pointsUsed: number;
    finalTotal: number;
  }) => void;
}

export function CartView({
  store,
  items,
  address,
  coupons,
  selectedCouponId,
  onSelectCoupon,
  userPoints,
  pointsInput,
  onChangePoints,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBack,
  onAddMoreFromStore,
  onCheckout,
}: CartViewProps) {
  const [couponModalOpen, setCouponModalOpen] = useState(false);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const deliveryFee = store ? store.deliveryFee : 0;
  const minOrderAmount = store ? store.minOrderAmount : 0;
  const shortfall = Math.max(0, minOrderAmount - subtotal);
  const meetsMinOrder = store !== null && subtotal >= minOrderAmount;
  const minOrderProgress =
    minOrderAmount > 0 ? Math.min(100, Math.round((subtotal / minOrderAmount) * 100)) : 100;

  const selectedCoupon = useMemo(
    () => coupons.find((c) => c.id === selectedCouponId) ?? null,
    [coupons, selectedCouponId]
  );

  const couponIsEligible = selectedCoupon
    ? isCouponEligible(selectedCoupon, subtotal)
    : false;

  const couponDiscount = useMemo(
    () => calculateCouponDiscount(selectedCoupon, subtotal, deliveryFee),
    [selectedCoupon, subtotal, deliveryFee]
  );

  const eligibleCouponCount = useMemo(
    () => coupons.filter((c) => isCouponEligible(c, subtotal)).length,
    [coupons, subtotal]
  );

  const maxUsablePoints = useMemo(() => {
    const afterCoupon = Math.max(0, subtotal + deliveryFee - couponDiscount);
    return Math.min(userPoints, afterCoupon);
  }, [userPoints, subtotal, deliveryFee, couponDiscount]);

  const effectivePointsUsed = Math.min(Math.max(0, pointsInput), maxUsablePoints);
  const finalTotal = Math.max(0, subtotal + deliveryFee - couponDiscount - effectivePointsUsed);

  const handlePointsInputChange = (raw: string) => {
    const digitsOnly = raw.replace(/[^0-9]/g, '');
    if (!digitsOnly) {
      onChangePoints(0);
      return;
    }
    const parsed = parseInt(digitsOnly, 10);
    onChangePoints(Math.min(parsed, maxUsablePoints));
  };

  if (!store || items.length === 0) {
    return (
      <div className="animate-view-enter flex min-h-full flex-col bg-white">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-neutral-100 bg-white px-2">
          <button
            type="button"
            onClick={onBack}
            className="flex h-11 w-11 items-center justify-center rounded-full text-neutral-900 hover:bg-neutral-100"
            aria-label="뒤로 가기"
          >
            <ArrowLeft className="h-[22px] w-[22px]" />
          </button>
          <h1 className="text-[16px] font-bold text-neutral-900">장바구니</h1>
          <div className="h-11 w-11" />
        </header>

        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-400">
            <ShoppingBag className="h-8 w-8 stroke-[1.6]" />
          </div>
          <p className="mt-4 text-[17px] font-bold text-neutral-900">
            장바구니가 비어 있어요
          </p>
          <p className="mt-1.5 text-[14px] text-neutral-500">
            마음에 드는 가게에서 메뉴를 담아보세요.
          </p>
          <button
            type="button"
            onClick={onBack}
            className="mt-6 min-h-[48px] rounded-xl bg-[#EA580C] px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#C2410C]"
          >
            가게 둘러보기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-view-enter flex min-h-full flex-col bg-neutral-50 pb-36">
      {/* Header */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-neutral-100 bg-white px-2">
        <button
          type="button"
          onClick={onBack}
          className="flex h-11 w-11 items-center justify-center rounded-full text-neutral-900 hover:bg-neutral-100"
          aria-label="뒤로 가기"
        >
          <ArrowLeft className="h-[22px] w-[22px]" />
        </button>
        <h1 className="text-[16px] font-bold text-neutral-900">장바구니</h1>
        <button
          type="button"
          onClick={onClearCart}
          className="min-h-[44px] whitespace-nowrap px-3 text-[13px] font-medium text-neutral-500 hover:text-neutral-900"
        >
          전체 삭제
        </button>
      </header>

      {/* Store & Address summary */}
      <section className="bg-white px-4 py-4">
        <p className="text-[12px] font-medium text-neutral-500">배달 주소</p>
        <p className="mt-0.5 text-[14px] font-semibold text-neutral-900">
          {address.label} · {address.detail}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3.5">
          <div>
            <p className="text-[16px] font-bold text-neutral-900">{store.name}</p>
            <p className="tabular-nums mt-0.5 text-[12px] text-neutral-500">
              최소주문 {formatPrice(store.minOrderAmount)} · {store.deliveryTimeMin}~{store.deliveryTimeMax}분 예상
            </p>
          </div>
          <button
            type="button"
            onClick={onAddMoreFromStore}
            className="min-h-[38px] shrink-0 whitespace-nowrap rounded-lg bg-neutral-100 px-3 text-[12px] font-semibold text-neutral-800 hover:bg-neutral-200"
          >
            메뉴 추가
          </button>
        </div>

        {/* Min order status bar */}
        {!meetsMinOrder && (
          <div className="mt-4 rounded-xl bg-orange-50 px-3.5 py-3">
            <div className="flex items-center justify-between text-[13px]">
              <span className="font-semibold text-[#C2410C]">
                {formatPrice(shortfall)} 더 담으면 주문 가능해요
              </span>
              <span className="tabular-nums text-[12px] font-medium text-orange-700">
                {minOrderProgress}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-orange-100">
              <div
                className="h-full rounded-full bg-[#EA580C] transition-all duration-300"
                style={{ width: `${minOrderProgress}%` }}
              />
            </div>
          </div>
        )}
      </section>

      {/* Cart Items */}
      <section className="mt-2 bg-white px-4">
        <div className="divide-y divide-neutral-100">
          {items.map((item) => {
            const lineTotal = item.unitPrice * item.quantity;
            return (
              <div key={item.key} className="py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[15px] font-bold text-neutral-900">
                      {item.menuName}
                    </h2>
                    {item.selectedOptions.length > 0 && (
                      <ul className="mt-1 space-y-0.5 text-[12px] text-neutral-500">
                        {item.selectedOptions.map((opt) => (
                          <li key={`${opt.groupId}-${opt.choiceId}`}>
                            {opt.choiceName}
                            {opt.price > 0 && (
                              <span className="tabular-nums">
                                {' '}
                                (+{formatPrice(opt.price)})
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.key)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
                    aria-label={`${item.menuName} 삭제`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <p className="tabular-nums text-[15px] font-bold text-neutral-900">
                    {formatPrice(lineTotal)}
                  </p>
                  <div className="flex items-center gap-2 rounded-lg border border-neutral-200 px-1 py-0.5">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.key, -1)}
                      disabled={item.quantity <= 1}
                      className="flex h-8 w-8 items-center justify-center rounded-md text-neutral-700 hover:bg-neutral-100 disabled:text-neutral-300 disabled:hover:bg-transparent"
                      aria-label="수량 감소"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="tabular-nums w-6 text-center text-[14px] font-semibold text-neutral-900">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.key, 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-md text-neutral-700 hover:bg-neutral-100"
                      aria-label="수량 증가"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Coupon & Points */}
      <section className="mt-2 bg-white px-4 py-4">
        <h2 className="text-[15px] font-bold text-neutral-900">할인 및 포인트</h2>

        {/* Coupon trigger */}
        <button
          type="button"
          onClick={() => setCouponModalOpen(true)}
          className="mt-3 flex min-h-[54px] w-full items-center justify-between gap-3 rounded-xl border border-neutral-200 px-3.5 py-2.5 text-left transition-colors hover:bg-neutral-50"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <TicketPercent className="h-5 w-5 shrink-0 text-[#EA580C]" />
            <div className="min-w-0">
              {selectedCoupon && couponIsEligible ? (
                <>
                  <p className="truncate text-[14px] font-semibold text-neutral-900">
                    {selectedCoupon.title}
                  </p>
                  <p className="tabular-nums text-[12px] font-semibold text-[#EA580C]">
                    -{formatPrice(couponDiscount)} 할인 적용 중
                  </p>
                </>
              ) : selectedCoupon && !couponIsEligible ? (
                <>
                  <p className="truncate text-[14px] font-medium text-neutral-700">
                    {selectedCoupon.title}
                  </p>
                  <p className="tabular-nums text-[12px] text-orange-700">
                    최소 {formatPrice(selectedCoupon.minOrderAmount)} 이상 주문 시 적용 가능
                  </p>
                </>
              ) : (
                <>
                  <p className="text-[14px] font-medium text-neutral-900">
                    쿠폰 선택
                  </p>
                  <p className="tabular-nums text-[12px] text-neutral-500">
                    사용 가능 {eligibleCouponCount}장 / 전체 {coupons.length}장
                  </p>
                </>
              )}
            </div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-neutral-400" />
        </button>

        {/* Points input */}
        <div className="mt-4 border-t border-neutral-100 pt-4">
          <div className="flex items-center justify-between">
            <label
              htmlFor="points-input"
              className="text-[14px] font-semibold text-neutral-900"
            >
              포인트 사용
            </label>
            <span className="tabular-nums text-[12px] text-neutral-500">
              보유 {formatNumber(userPoints)}P
            </span>
          </div>

          <div className="mt-2.5 flex items-center gap-2">
            <div className="relative flex-1">
              <input
                id="points-input"
                type="text"
                inputMode="numeric"
                value={effectivePointsUsed === 0 ? '' : String(effectivePointsUsed)}
                onChange={(e) => handlePointsInputChange(e.target.value)}
                placeholder="0"
                disabled={maxUsablePoints === 0}
                className="tabular-nums h-11 w-full rounded-xl border border-neutral-200 bg-white pl-3.5 pr-8 text-right text-[14px] font-semibold text-neutral-900 placeholder:text-neutral-400 focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 disabled:bg-neutral-100 disabled:text-neutral-400"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[13px] font-medium text-neutral-500">
                P
              </span>
            </div>

            {effectivePointsUsed > 0 && (
              <button
                type="button"
                onClick={() => onChangePoints(0)}
                className="h-11 shrink-0 whitespace-nowrap rounded-xl bg-neutral-100 px-3 text-[13px] font-semibold text-neutral-700 hover:bg-neutral-200"
              >
                초기화
              </button>
            )}

            <button
              type="button"
              onClick={() => onChangePoints(maxUsablePoints)}
              disabled={maxUsablePoints === 0 || effectivePointsUsed === maxUsablePoints}
              className="h-11 shrink-0 whitespace-nowrap rounded-xl bg-neutral-900 px-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-neutral-400"
            >
              전액 사용
            </button>
          </div>
          {userPoints > maxUsablePoints && (
            <p className="tabular-nums mt-1.5 text-[12px] text-neutral-500">
              이번 주문에서 최대 {formatNumber(maxUsablePoints)}P까지 사용할 수 있어요.
            </p>
          )}
        </div>
      </section>

      {/* Payment Breakdown */}
      <section className="mt-2 bg-white px-4 py-5">
        <h2 className="text-[15px] font-bold text-neutral-900">결제 금액</h2>
        <dl className="tabular-nums mt-3 space-y-2.5 text-[14px]">
          <div className="flex items-center justify-between text-neutral-600">
            <dt>메뉴 총액</dt>
            <dd className="font-medium text-neutral-900">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex items-center justify-between text-neutral-600">
            <dt>배달팁</dt>
            <dd className="font-medium text-neutral-900">{formatPrice(deliveryFee)}</dd>
          </div>
          {couponDiscount > 0 && (
            <div className="flex items-center justify-between text-[#EA580C]">
              <dt>쿠폰 할인</dt>
              <dd className="font-semibold">-{formatPrice(couponDiscount)}</dd>
            </div>
          )}
          {effectivePointsUsed > 0 && (
            <div className="flex items-center justify-between text-[#EA580C]">
              <dt>포인트 사용</dt>
              <dd className="font-semibold">-{formatPrice(effectivePointsUsed)}</dd>
            </div>
          )}
          <div className="flex items-center justify-between border-t border-neutral-100 pt-3.5 text-[16px] font-bold text-neutral-900">
            <dt>최종 결제 금액</dt>
            <dd className="text-[#EA580C]">{formatPrice(finalTotal)}</dd>
          </div>
        </dl>
      </section>

      {/* Sticky bottom checkout bar */}
      <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 border-t border-neutral-100 bg-white/95 px-4 pb-5 pt-3 backdrop-blur-md">
        <button
          type="button"
          disabled={!meetsMinOrder}
          onClick={() =>
            onCheckout({
              subtotal,
              deliveryFee,
              couponTitle:
                selectedCoupon && couponIsEligible ? selectedCoupon.title : null,
              couponDiscount,
              pointsUsed: effectivePointsUsed,
              finalTotal,
            })
          }
          className="tabular-nums flex h-[52px] w-full items-center justify-center rounded-xl bg-[#EA580C] px-4 text-[15px] font-bold text-white transition-colors hover:bg-[#C2410C] active:scale-[0.99] disabled:bg-neutral-200 disabled:text-neutral-500"
        >
          {meetsMinOrder
            ? `${formatPrice(finalTotal)} 결제하기`
            : `${formatPrice(shortfall)} 더 담으면 주문 가능해요`}
        </button>
      </div>

      {/* Coupon Selection Sheet */}
      {couponModalOpen && (
        <div
          className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-[1px]"
          onClick={() => setCouponModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="쿠폰 선택"
        >
          <div
            className="animate-sheet-up flex max-h-[80vh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 border-b border-neutral-100 px-5 pb-3 pt-3">
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-neutral-200" />
              <div className="flex items-center justify-between">
                <h2 className="text-[17px] font-bold text-neutral-900">쿠폰 선택</h2>
                <button
                  type="button"
                  onClick={() => setCouponModalOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100"
                  aria-label="닫기"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-3">
              <button
                type="button"
                onClick={() => {
                  onSelectCoupon(null);
                  setCouponModalOpen(false);
                }}
                className={`mb-2 flex min-h-[52px] w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                  selectedCouponId === null
                    ? 'border-[#EA580C] bg-orange-50/50'
                    : 'border-neutral-200 hover:bg-neutral-50'
                }`}
              >
                <span className="text-[14px] font-semibold text-neutral-900">
                  쿠폰 적용 안 함
                </span>
                {selectedCouponId === null && (
                  <Check className="h-5 w-5 text-[#EA580C]" />
                )}
              </button>

              <div className="space-y-2.5">
                {coupons.map((coupon) => {
                  const eligible = isCouponEligible(coupon, subtotal);
                  const previewDiscount = calculateCouponDiscount(
                    coupon,
                    subtotal,
                    deliveryFee
                  );
                  const isSelected = selectedCouponId === coupon.id;

                  return (
                    <button
                      key={coupon.id}
                      type="button"
                      disabled={!eligible}
                      onClick={() => {
                        onSelectCoupon(coupon.id);
                        setCouponModalOpen(false);
                      }}
                      className={`flex w-full items-start justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                        !eligible
                          ? 'cursor-not-allowed border-neutral-100 bg-neutral-50 opacity-60'
                          : isSelected
                          ? 'border-[#EA580C] bg-orange-50/50'
                          : 'border-neutral-200 hover:bg-neutral-50'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-[14px] font-bold text-neutral-900">
                          {coupon.title}
                        </p>
                        <p className="mt-0.5 text-[12px] text-neutral-500">
                          {coupon.description}
                        </p>
                        <p
                          className={`tabular-nums mt-1.5 text-[12px] font-semibold ${
                            eligible ? 'text-[#EA580C]' : 'text-neutral-500'
                          }`}
                        >
                          {eligible
                            ? `-${formatPrice(previewDiscount)} 할인 가능`
                            : `${formatPrice(
                                coupon.minOrderAmount - subtotal
                              )} 더 담으면 사용 가능`}
                        </p>
                      </div>
                      {isSelected && eligible && (
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
