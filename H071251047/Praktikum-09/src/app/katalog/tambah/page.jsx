
import Link from "next/link";
import { tambahBuku } from "../actions";

export default function TambahBukuPage() {
    return (
        <section className="mx-auto max-w-3xl px-5 py-12">
            <h1 className="font-judul text-3xl font-bold">
                Tambah Buku Baru
            </h1>

            <p className="mt-2 text-cokelat">
                Masukkan informasi buku yang ingin ditambahkan.
            </p>

            <form action={tambahBuku} className="mt-8 space-y-5">

                <div>
                    <label>Judul Buku</label>
                    <input
                        type="text"
                        name="judul"
                        required
                        className="w-full rounded-xl border p-3 mt-2"
                    />
                </div>

                <div>
                    <label>Penulis</label>
                    <input
                        type="text"
                        name="penulis"
                        required
                        className="w-full rounded-xl border p-3 mt-2"
                    />
                </div>

                <div>
                    <label>Kategori</label>
                    <select
                        name="kategori"
                        required
                        className="w-full rounded-xl border p-3 mt-2"
                    >
                        <option value="">Pilih Kategori</option>
                        <option value="Teknologi">Teknologi</option>
                        <option value="Fiksi">Fiksi</option>
                        <option value="Pengembangan Diri">Pengembangan Diri</option>
                    </select>
                </div>

                <div>
                    <label>Tahun Terbit</label>
                    <input
                        type="number"
                        name="tahun"
                        required
                        min="1"
                        className="w-full rounded-xl border p-3 mt-2"
                    />
                </div>

                <div>
                    <label>Status Buku</label>
                    <select
                        name="tersedia"
                        required
                        className="w-full rounded-xl border p-3 mt-2"
                    >
                        <option value="true">Tersedia</option>
                        <option value="false">Sedang Dipinjam</option>
                    </select>
                </div>

                <div>
                    <label>Sinopsis</label>
                    <textarea
                        name="sinopsis"
                        required
                        rows="5"
                        className="w-full rounded-xl border p-3 mt-2"
                    />
                </div>

                <div className="flex gap-3">
                    <button
                        type="submit"
                        className="rounded-full bg-oranye px-6 py-3 font-bold text-white"
                    >
                        Simpan Buku
                    </button>

                    <Link
                        href="/katalog"
                        className="rounded-full bg-gray-200 px-6 py-3 font-bold"
                    >
                        Batal
                    </Link>
                </div>

            </form>
        </section>
    );
}
