"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";

export default function DeleteProductButton({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!confirm(`Delete "${productName}"? This cannot be undone.`)) return;
    setDeleting(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/products/${productId}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not delete.");
        setDeleting(false);
        return;
      }
      router.refresh();
    } catch {
      setError("Network error.");
      setDeleting(false);
    }
  };

  return (
    <div className="flex items-center justify-end gap-1">
      {error && <span className="text-xs text-red-500">{error}</span>}
      <button
        type="button"
        onClick={handleDelete}
        disabled={deleting}
        aria-label={`Delete ${productName}`}
        className="rounded-lg p-1.5 text-ink/40 transition-colors hover:bg-red-50 hover:text-red-500 disabled:opacity-50"
      >
        {deleting ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
      </button>
    </div>
  );
}
