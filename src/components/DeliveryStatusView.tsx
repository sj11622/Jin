import {
  Bike,
  CheckCircle2,
  ChefHat,
  Clock,
  FastForward,
  Home,
} from 'lucide-react';
import { ActiveOrder, DeliveryStep } from '../types/delivery';
import { formatPrice } from '../utils/format';

export const DELIVERY_STEPS: {
  step: DeliveryStep;
  label: string;
  headline: string;
  subtext: string;
  progress: number;
}[] = [
  {
    step: 0,
    label: '주문 접수 대기',
    headline: '가게에서 주문을 확인하고 있어요',
    subtext: '접수가 완료되면 곧바로 조리를 시작합니다.',
    progress: 14,
  },
  {
    step: 1,
    label: '조리 중',
    headline: '주문하신 음식을 맛있게 조리 중이에요',
    subtext: '신선한 재료로 정성껏 준비하고 있습니다.',
    progress: 48,
  },
  {
    step: 2,
    label: '배달 중',
    headline: '라이더가 고객님께 이동하고 있어요',
    subtext: '따뜻한 상태 그대로 안전하게 배달해 드릴게요.',
    progress: 82,
  },
  {
    step: 3,
    label: '배달 완료',
    headline: '배달이 완료되었어요',
    subtext: '맛있게 드시고 좋은 하루 보내세요.',
    progress: 100,
  },
];

interface DeliveryStatusViewProps {
  order: ActiveOrder;
  step: DeliveryStep;
  onAdvanceStep: () => void;
  onGoHome: () => void;
}

export function DeliveryStatusView({
  order,
  step,
  onAdvanceStep,
  onGoHome,
}: DeliveryStatusViewProps) {
  const currentInfo = DELIVERY_STEPS[step];
  const isCompleted = step === 3;

  const renderStageIcon = () => {
    if (step === 0) {
      return (
        <div className="animate-gentle-bounce flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-[#EA580C]">
          <Clock className="h-8 w-8 stroke-[1.9]" />
        </div>
      );
    }
    if (step === 1) {
      return (
        <div className="animate-gentle-bounce flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-[#EA580C]">
          <ChefHat className="h-8 w-8 stroke-[1.9]" />
        </div>
      );
    }
    if (step === 2) {
      return (
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-[#EA580C]">
          <Bike className="animate-rider-slide h-8 w-8 stroke-[1.9]" />
        </div>
      );
    }
    return (
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-neutral-900 text-white">
        <CheckCircle2 className="h-8 w-8 stroke-[2]" />
      </div>
    );
  };

  return (
    <div className="animate-view-enter flex min-h-full flex-col bg-neutral-50 pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-neutral-100 bg-white px-4">
        <h1 className="text-[16px] font-bold text-neutral-900">배달 현황</h1>
        <button
          type="button"
          onClick={onGoHome}
          className="flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
        >
          <Home className="h-4 w-4" />
          홈
        </button>
      </header>

      {/* Main status card */}
      <section className="bg-white px-5 pb-6 pt-7">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="tabular-nums text-[12px] font-semibold text-[#EA580C]">
              주문번호 {order.orderNumber} · {order.createdAt}
            </p>
            <h2 className="mt-2 text-[22px] font-bold leading-snug tracking-tight text-neutral-900 [text-wrap:balance]">
              {currentInfo.headline}
            </h2>
            <p className="mt-1.5 text-[14px] text-neutral-500">
              {currentInfo.subtext}
            </p>
          </div>
          <div className="shrink-0">{renderStageIcon()}</div>
        </div>

        {/* Progress Bar */}
        <div className="mt-7">
          <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                isCompleted ? 'bg-neutral-900' : 'bg-[#EA580C]'
              }`}
              style={{ width: `${currentInfo.progress}%` }}
            />
          </div>

          <div className="mt-4 grid grid-cols-4 gap-1">
            {DELIVERY_STEPS.map((item) => {
              const reached = step >= item.step;
              const isCurrent = step === item.step;
              return (
                <div key={item.step} className="text-center">
                  <p
                    className={`text-[11px] leading-tight transition-colors ${
                      isCurrent
                        ? isCompleted
                          ? 'font-bold text-neutral-900'
                          : 'font-bold text-[#EA580C]'
                        : reached
                        ? 'font-semibold text-neutral-800'
                        : 'font-medium text-neutral-400'
                    }`}
                  >
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ETA or Skip Action */}
        <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4">
          <div className="text-[13px]">
            <span className="text-neutral-500">예상 소요 시간 </span>
            <span className="tabular-nums font-bold text-neutral-900">
              {isCompleted ? '도착 완료' : order.estimatedMinutes}
            </span>
          </div>

          {!isCompleted && (
            <button
              type="button"
              onClick={onAdvanceStep}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-neutral-100 px-2.5 text-[12px] font-semibold text-neutral-600 transition-colors hover:bg-neutral-200 hover:text-neutral-900"
            >
              <FastForward className="h-3.5 w-3.5" />
              다음 단계로 건너뛰기
            </button>
          )}
        </div>
      </section>

      {/* Order Detail Receipt */}
      <section className="mt-2 bg-white px-5 py-5">
        <h3 className="text-[15px] font-bold text-neutral-900">주문 내역</h3>
        <p className="mt-1 text-[13px] font-semibold text-neutral-700">
          {order.storeName}
        </p>
        <p className="mt-0.5 text-[12px] text-neutral-500">{order.address}</p>

        <ul className="mt-4 divide-y divide-neutral-100 border-t border-neutral-100">
          {order.items.map((item) => (
            <li
              key={item.key}
              className="flex items-start justify-between gap-3 py-3 text-[13px]"
            >
              <div className="min-w-0">
                <p className="font-semibold text-neutral-900">
                  {item.menuName} × {item.quantity}
                </p>
                {item.selectedOptions.length > 0 && (
                  <p className="mt-0.5 text-[12px] text-neutral-500">
                    {item.selectedOptions.map((o) => o.choiceName).join(', ')}
                  </p>
                )}
              </div>
              <span className="tabular-nums shrink-0 font-semibold text-neutral-900">
                {formatPrice(item.unitPrice * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="tabular-nums mt-2 space-y-1.5 border-t border-neutral-100 pt-3.5 text-[13px]">
          <div className="flex justify-between text-neutral-500">
            <dt>메뉴 총액</dt>
            <dd>{formatPrice(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between text-neutral-500">
            <dt>배달팁</dt>
            <dd>{formatPrice(order.deliveryFee)}</dd>
          </div>
          {order.couponDiscount > 0 && (
            <div className="flex justify-between text-[#EA580C]">
              <dt>쿠폰 할인 {order.couponTitle ? `(${order.couponTitle})` : ''}</dt>
              <dd>-{formatPrice(order.couponDiscount)}</dd>
            </div>
          )}
          {order.pointsUsed > 0 && (
            <div className="flex justify-between text-[#EA580C]">
              <dt>포인트 사용</dt>
              <dd>-{formatPrice(order.pointsUsed)}</dd>
            </div>
          )}
          <div className="flex justify-between pt-2 text-[15px] font-bold text-neutral-900">
            <dt>총 결제 금액</dt>
            <dd>{formatPrice(order.finalTotal)}</dd>
          </div>
        </dl>
      </section>

      {/* Bottom fixed CTA */}
      <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 border-t border-neutral-100 bg-white/95 px-4 pb-5 pt-3 backdrop-blur-md">
        {isCompleted ? (
          <button
            type="button"
            onClick={onGoHome}
            className="flex h-[52px] w-full items-center justify-center rounded-xl bg-[#EA580C] text-[15px] font-bold text-white transition-colors hover:bg-[#C2410C]"
          >
            홈으로 돌아가기
          </button>
        ) : (
          <button
            type="button"
            onClick={onGoHome}
            className="flex h-[52px] w-full items-center justify-center rounded-xl bg-neutral-900 text-[15px] font-semibold text-white transition-colors hover:bg-neutral-800"
          >
            계속 둘러보기
          </button>
        )}
      </div>
    </div>
  );
}
