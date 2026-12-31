interface ConfirmReplaceModalProps {
  currentStoreName: string;
  newStoreName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmReplaceModal({
  currentStoreName,
  newStoreName,
  onCancel,
  onConfirm,
}: ConfirmReplaceModalProps) {
  return (
    <div
      className="animate-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-black/45 px-5 backdrop-blur-[1px]"
      onClick={onCancel}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="replace-dialog-title"
      aria-describedby="replace-dialog-desc"
    >
      <div
        className="w-full max-w-[340px] rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2
          id="replace-dialog-title"
          className="text-[17px] font-bold tracking-tight text-neutral-900"
        >
          장바구니를 비우고 새로 담을까요?
        </h2>
        <p
          id="replace-dialog-desc"
          className="mt-2 text-[14px] leading-relaxed text-neutral-600"
        >
          현재 장바구니에 <strong className="font-semibold text-neutral-900">{currentStoreName}</strong>의 메뉴가 담겨 있어요. <strong className="font-semibold text-neutral-900">{newStoreName}</strong>의 메뉴로 바꾸시겠어요?
        </p>

        <div className="mt-6 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="h-12 rounded-xl bg-neutral-100 text-[14px] font-semibold text-neutral-700 transition-colors hover:bg-neutral-200"
          >
            취소
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-12 rounded-xl bg-[#EA580C] text-[14px] font-bold text-white transition-colors hover:bg-[#C2410C]"
          >
            비우고 담기
          </button>
        </div>
      </div>
    </div>
  );
}
