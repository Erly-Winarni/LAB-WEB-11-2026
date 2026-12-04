
import Beranda from "@/components/Beranda";
import pool from "@/lib/db";

export default async function Home() {

    // Menghitung statistik buku dari database
    const hasil = await pool.query(`
        SELECT
            COUNT(*) AS total,
            COUNT(CASE WHEN tersedia = TRUE THEN 1 END) AS tersedia,
            COUNT(CASE WHEN tersedia = FALSE THEN 1 END) AS dipinjam
        FROM buku
    `);

    const statistik = hasil.rows[0];

    return (
        <Beranda
            nama="Pustaka Senja"
            slogan="Tempat singgah untuk membaca."
            deskripsi="Ruang baca dan perpustakaan komunitas di dekat kampus. Pinjam buku, baca di tempat, atau usulkan judul baru."
            lokasi="Perpustakaan Kampus Universitas Hasanuddin"
            jamBuka="Senin - Sabtu: 09.00 - 20.00 WITA"
            totalBuku={Number(statistik.total)}
            bukuTersedia={Number(statistik.tersedia)}
            bukuDipinjam={Number(statistik.dipinjam)}
        />
    );
}
