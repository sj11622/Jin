import { useMemo, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { MenuItem, SelectedOption, Store } from '../types/delivery';
import { calculateUnitPrice, formatPrice } from '../utils/format';

interface MenuOptionModalProps {
  store: Store;
  menu: MenuItem;
  onClose: () => void;
  onAddToCart: (selectedOptions: SelectedOption[], quantity: number) => void;
}

export function MenuOptionModal({
  store,
  menu,
  onClose,
  onAddToCart,
}: MenuOptionModalProps) {
  const [requiredSelections, setRequiredSelections] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    menu.optionGroups.forEach((group) => {
      if (group.required && group.choices.length > 0) {
        initial[group.id] = group.choices[0].id;
      }
    });
    return initial;
  });

  const [optionalSelections, setOptionalSelections] = useState<Record<string, string[]>>({});
  const [quantity, setQuantity] = useState(1);

  const selectedOptions = useMemo<SelectedOption[]>(() => {
    const result: SelectedOption[] = [];
    menu.optionGroups.forEach((group) => {
      if (group.required) {
        const chosenId = requiredSelections[group.id];
        const choice = group.choices.find((c) => c.id === chosenId);
        if (choice) {
          result.push({
            groupId: group.id,
            groupTitle: group.title,
            choiceId: choice.id,
            choiceName: choice.name,
            price: choice.price,
          });
        }
      } else {
        const chosenIds = optionalSelections[group.id] || [];
        chosenIds.forEach((id) => {
          const choice = group.choices.find((c) => c.id === id);
          if (choice) {
            result.push({
              groupId: group.id,
              groupTitle: group.title,
              choiceId: choice.id,
              choiceName: choice.name,
              price: choice.price,
            });
          }
        });
      }
    });
    return result;
  }, [menu.optionGroups, requiredSelections, optionalSelections]);

  const unitPrice = useMemo(
    () => calculateUnitPrice(menu.price, selectedOptions),
    [menu.price, selectedOptions]
  );

  const totalPrice = unitPrice * quantity;

  const isMissingRequired = useMemo(() => {
    return menu.optionGroups.some(
      (group) => group.required && !requiredSelections[group.id]
    );
  }, [menu.optionGroups, requiredSelections]);

  const toggleOptional = (groupId: string, choiceId: string) => {
    setOptionalSelections((prev) => {
      const current = prev[groupId] || [];
      const exists = current.includes(choiceId);
      return {
        ...prev,
        [groupId]: exists
          ? current.filter((id) => id !== choiceId)
          : [...current, choiceId],
      };
    });
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${menu.name} 옵션 선택`}
    >
      <div
        className="animate-sheet-up flex max-h-[88vh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="shrink-0 border-b border-neutral-100 px-5 pb-3 pt-3">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-neutral-200" />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[12px] font-medium text-neutral-500">{store.name}</p>
              <h2 className="mt-0.5 text-[19px] font-bold tracking-tight text-neutral-900">
                {menu.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100"
              aria-label="닫기"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-neutral-500">
            {menu.description}
          </p>
          <p className="tabular-nums mt-2 text-[16px] font-bold text-neutral-900">
            기본 {formatPrice(menu.price)}
          </p>
        </div>

        {/* Scrollable option groups */}
        <div className="flex-1 overflow-y-auto px-5 py-2">
          {menu.optionGroups.length === 0 ? (
            <p className="py-6 text-center text-[13px] text-neutral-500">
              추가 선택 옵션이 없는 단일 메뉴입니다.
            </p>
          ) : (
            <div className="divide-y divide-neutral-100">
              {menu.optionGroups.map((group) => (
                <fieldset key={group.id} className="py-4">
                  <legend className="mb-3 flex w-full items-center justify-between">
                    <span className="text-[15px] font-bold text-neutral-900">
                      {group.title}
                    </span>
                    <span
                      className={`text-[12px] font-semibold ${
                        group.required ? 'text-[#EA580C]' : 'text-neutral-400'
                      }`}
                    >
                      {group.required ? '필수 · 1개 선택' : '선택 · 중복 가능'}
                    </span>
                  </legend>

                  <div className="space-y-1">
                    {group.choices.map((choice) => {
                      const isChecked = group.required
                        ? requiredSelections[group.id] === choice.id
                        : (optionalSelections[group.id] || []).includes(choice.id);

                      return (
                        <label
                          key={choice.id}
                          className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                            isChecked ? 'bg-orange-50/70' : 'hover:bg-neutral-50'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <input
                              type={group.required ? 'radio' : 'checkbox'}
                              name={group.id}
                              checked={isChecked}
                              onChange={() => {
                                if (group.required) {
                                  setRequiredSelections((prev) => ({
                                    ...prev,
                                    [group.id]: choice.id,
                                  }));
                                } else {
                                  toggleOptional(group.id, choice.id);
                                }
                              }}
                              className="sr-only"
                            />
                            {group.required ? (
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                                  isChecked
                                    ? 'border-[#EA580C] bg-white'
                                    : 'border-neutral-300 bg-white'
                                }`}
                                aria-hidden="true"
                              >
                                {isChecked && (
                                  <span className="h-2.5 w-2.5 rounded-full bg-[#EA580C]" />
                                )}
                              </span>
                            ) : (
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                                  isChecked
                                    ? 'border-[#EA580C] bg-[#EA580C] text-white'
                                    : 'border-neutral-300 bg-white'
                                }`}
                                aria-hidden="true"
                              >
                                {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                              </span>
                            )}
                            <span className="truncate text-[14px] font-medium text-neutral-900">
                              {choice.name}
                            </span>
                          </div>
                          <span className="tabular-nums shrink-0 text-[13px] font-medium text-neutral-600">
                            {choice.price > 0 ? `+${formatPrice(choice.price)}` : '기본'}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>
          )}

          {/* Quantity control */}
          <div className="flex items-center justify-between border-t border-neutral-100 py-5">
            <span className="text-[15px] font-bold text-neutral-900">수량</span>
            <div className="flex items-center gap-3 rounded-xl border border-neutral-200 px-1.5 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-700 transition-colors hover:bg-neutral-100 disabled:text-neutral-300 disabled:hover:bg-transparent"
                aria-label="수량 감소"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="tabular-nums w-6 text-center text-[15px] font-bold text-neutral-900">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-700 transition-colors hover:bg-neutral-100"
                aria-label="수량 증가"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="shrink-0 border-t border-neutral-100 bg-white px-5 pb-6 pt-3">
          <button
            type="button"
            disabled={isMissingRequired}
            onClick={() => onAddToCart(selectedOptions, quantity)}
            className="tabular-nums flex h-[52px] w-full items-center justify-center rounded-xl bg-[#EA580C] px-4 text-[15px] font-bold text-white transition-colors hover:bg-[#C2410C] active:scale-[0.99] disabled:bg-neutral-200 disabled:text-neutral-400"
          >
            {formatPrice(totalPrice)} 담기
          </button>
        </div>
      </div>
    </div>
  );
}
