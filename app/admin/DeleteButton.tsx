"use client";

export default function DeleteButton() {
  return (
    <button
      type="submit"
      className="adm-del"
      aria-label="Xoá"
      title="Xoá"
      onClick={(e) => {
        if (!confirm("Xoá xác nhận này? Lời chúc cũng sẽ biến mất khỏi thiệp.")) e.preventDefault();
      }}
    >
      ✕
    </button>
  );
}
