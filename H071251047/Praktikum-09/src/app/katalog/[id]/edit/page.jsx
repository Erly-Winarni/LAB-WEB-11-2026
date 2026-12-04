import pool from "@/lib/db";
import Link from "next/link";
import Image from "next/image";
import { editBuku } from "../../actions";

export default async function EditBukuPage({ params }) {
    const { id } = await params;
    const idBuku = Number(id);

    let buku = null;

    if (Number.isInteger(idBuku) && idBuku > 0) {
        const hasil = await pool.query(
            "SELECT * FROM buku WHERE id = $1",
            [idBuku]
        );
        buku = hasil.rows[0];
    }

    if (!buku) {
        return (
            <section>
                <div className="mx-auto max-w-7xl md:pl-10 px-5 pb-16 pt-6">
                    <h1 className="text-3xl font-judul font-extrabold leading-tight sm:text-5xl">
                        Buku Tidak Ditemukan
                    </h1>
                    <p className="mt-2 text-lg text-cokelat max-w-xl">
                        Alamat yang kamu buka tidak cocok dengan koleksi kami.
                    </p>
                </div>

                <div className="rounded-t-[3rem] bg-kertas text-center py-12">
                    <Image
                        src="/not-found-book.svg"
                        alt="Not Found Image"
                        width={240}
                        height={150}
                        className="mx-auto"
                    />

                    <h2 className="mt-6 font-judul text-2xl font-bold">
                        Buku dengan id <span className="text-oranye">{id}</span> tidak ada
                    </h2>

                    <p className="mt-2 text-cokelat">
                        Cek lagi alamatnya, atau pilih buku dari katalog.
                    </p>

                    <Link
                        href="/katalog"
                        className="mt-6 inline-flex items-center rounded-full bg-oranye px-7 py-3 font-bold text-white shadow-md btn-angkat"
                    >
                        Kembali ke Katalog
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section className="mx-auto max-w-3xl px-5 py-12">
            <div className="mb-6">
                <Link
                    href={`/katalog/${buku.id}`}
                    className="inline-flex items-center text-sm font-bold text-oranye hover:underline"
                >
                    &larr; Kembali ke Detail Buku
                </Link>
            </div>

            <h1 className="font-judul text-3xl font-bold">
                Edit Data Buku
            </h1>

            <p className="mt-2 text-cokelat">
                Perbarui informasi buku yang tersimpan di katalog perpustakaan.
            </p>

            <form action={editBuku} className="mt-8 space-y-5">
                <input type="hidden" name="id" value={buku.id} />

                <div>
                    <label className="font-medium text-gray-700">Judul Buku</label>
                    <input
                        type="text"
                        name="judul"
                        defaultValue={buku.judul}
                        required
                        className="w-full rounded-xl border p-3 mt-2 input-focus"
                    />
                </div>

                <div>
                    <label className="font-medium text-gray-700">Penulis</label>
                    <input
                        type="text"
                        name="penulis"
                        defaultValue={buku.penulis}
                        required
                        className="w-full rounded-xl border p-3 mt-2 input-focus"
                    />
                </div>

                <div>
                    <label className="font-medium text-gray-700">Kategori</label>
                    <select
                        name="kategori"
                        defaultValue={buku.kategori}
                        required
                        className="w-full rounded-xl border p-3 mt-2 input-focus"
                    >
                        <option value="">Pilih Kategori</option>
                        <option value="Teknologi">Teknologi</option>
                        <option value="Fiksi">Fiksi</option>
                        <option value="Pengembangan Diri">Pengembangan Diri</option>
                    </select>
                </div>

                <div>
                    <label className="font-medium text-gray-700">Tahun Terbit</label>
                    <input
                        type="number"
                        name="tahun"
                        defaultValue={buku.tahun}
                        required
                        min="1"
                        className="w-full rounded-xl border p-3 mt-2 input-focus"
                    />
                </div>

                <div>
                    <label className="font-medium text-gray-700">Status Buku</label>
                    <select
                        name="tersedia"
                        defaultValue={buku.tersedia ? "true" : "false"}
                        required
                        className="w-full rounded-xl border p-3 mt-2 input-focus"
                    >
                        <option value="true">Tersedia</option>
                        <option value="false">Sedang Dipinjam</option>
                    </select>
                </div>

                <div>
                    <label className="font-medium text-gray-700">Sinopsis</label>
                    <textarea
                        name="sinopsis"
                        defaultValue={buku.sinopsis}
                        required
                        rows="5"
                        className="w-full rounded-xl border p-3 mt-2 input-focus"
                    />
                </div>

                <div className="flex gap-3 pt-3">
                    <button
                        type="submit"
                        className="rounded-full bg-oranye px-6 py-3 font-bold text-white btn-angkat"
                    >
                        Simpan Perubahan
                    </button>

                    <Link
                        href={`/katalog/${buku.id}`}
                        className="rounded-full bg-gray-200 px-6 py-3 font-bold text-gray-700 hover:bg-gray-300 transition"
                    >
                        Batal
                    </Link>
                </div>

            </form>
        </section>
    );
}
