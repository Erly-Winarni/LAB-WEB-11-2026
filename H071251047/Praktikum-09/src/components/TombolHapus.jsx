"use client";

import { useFormStatus } from "react-dom";
import { hapusBuku } from "@/app/katalog/actions";

function SubmitButton({ label = "Hapus", className }) {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className={
                className ||
                "inline-flex items-center justify-center rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-50 btn-tekan"
            }
            aria-label={label}
        >
            {pending ? "Menghapus..." : label}
        </button>
    );
}

export default function TombolHapus({
    id,
    judul = "",
    label = "Hapus",
    className = "inline-block",
    buttonClassName
}) {
    const handleSubmit = (e) => {
        const pesan = judul
            ? `Apakah Anda yakin ingin menghapus buku "${judul}"?`
            : "Apakah Anda yakin ingin menghapus buku ini?";

        const konfirmasi = window.confirm(pesan);
        if (!konfirmasi) {
            e.preventDefault();
        }
    };

    return (
        <form action={hapusBuku} onSubmit={handleSubmit} className={className}>
            <input type="hidden" name="id" value={id} />
            <SubmitButton label={label} className={buttonClassName} />
        </form>
    );
}
