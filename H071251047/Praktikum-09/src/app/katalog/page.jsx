import pool from "@/lib/db";
import BukuCard from "@/components/BukuCard";

export default async function BukuCardPage() {
    const hasil = await pool.query(
        "SELECT * FROM buku ORDER BY id"
    );

    const dataBuku = hasil.rows;

    const jumlahBuku = dataBuku.length;

    return (
        <BukuCard
            dataBuku={dataBuku}
            jumlahBuku={jumlahBuku}>

        </BukuCard>
    )
}