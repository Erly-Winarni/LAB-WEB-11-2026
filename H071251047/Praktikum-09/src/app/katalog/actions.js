"use server";

import pool from "@/lib/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function tambahBuku(formData) {
    // Mengambil data dari formulir
    const judul = formData.get("judul");
    const penulis = formData.get("penulis");
    const kategori = formData.get("kategori");
    const tahun = Number(formData.get("tahun"));
    const status = formData.get("tersedia");
    const tersedia = status === "true";
    const sinopsis = formData.get("sinopsis");

    // Validasi data
    if (
        !judul?.trim() ||
        !penulis?.trim() ||
        !["Teknologi", "Fiksi", "Pengembangan Diri"].includes(kategori) ||
        !Number.isInteger(tahun) ||
        tahun < 1700 || tahun > 2026 ||
        !["true", "false"].includes(status) ||
        !sinopsis?.trim()
    ) {
        throw new Error("Data buku tidak valid!");
    }

    // Memasukkan data ke PostgreSQL menggunakan raw SQL parameterized query
    await pool.query(
        `INSERT INTO buku
        (judul, penulis, kategori, tahun, tersedia, sinopsis)
        VALUES ($1, $2, $3, $4, $5, $6)`,
        [
            judul.trim(),
            penulis.trim(),
            kategori,
            tahun,
            tersedia,
            sinopsis.trim()
        ]
    );

    // Memperbarui cache halaman
    revalidatePath("/katalog");
    revalidatePath("/");

    // Kembali ke katalog
    redirect("/katalog");
}

export async function editBuku(formData) {
    // Mengambil data dari formulir
    const id = Number(formData.get("id"));
    const judul = formData.get("judul");
    const penulis = formData.get("penulis");
    const kategori = formData.get("kategori");
    const tahun = Number(formData.get("tahun"));
    const status = formData.get("tersedia");
    const tersedia = status === "true";
    const sinopsis = formData.get("sinopsis");

    // Validasi data
    if (
        !Number.isInteger(id) ||
        id <= 0 ||
        !judul?.trim() ||
        !penulis?.trim() ||
        !["Teknologi", "Fiksi", "Pengembangan Diri"].includes(kategori) ||
        !Number.isInteger(tahun) ||
        tahun < 1700 || tahun > 2026 ||
        !["true", "false"].includes(status) ||
        !sinopsis?.trim()
    ) {
        throw new Error("Data buku tidak valid!");
    }

    // Memperbarui data di PostgreSQL menggunakan raw SQL parameterized query dan WHERE id
    await pool.query(
        `UPDATE buku
        SET judul = $1, penulis = $2, kategori = $3, tahun = $4, tersedia = $5, sinopsis = $6
        WHERE id = $7`,
        [
            judul.trim(),
            penulis.trim(),
            kategori,
            tahun,
            tersedia,
            sinopsis.trim(),
            id
        ]
    );

    // Memperbarui cache halaman
    revalidatePath("/katalog");
    revalidatePath(`/katalog/${id}`);
    revalidatePath("/");

    // Kembali ke detail buku
    redirect(`/katalog/${id}`);
}

export async function hapusBuku(formDataOrId) {
    let id;
    if (formDataOrId && typeof formDataOrId.get === "function") {
        id = Number(formDataOrId.get("id"));
    } else {
        id = Number(formDataOrId);
    }

    // Validasi id
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("ID buku tidak valid!");
    }

    // Menghapus data di PostgreSQL menggunakan raw SQL parameterized query dan WHERE id
    await pool.query(
        "DELETE FROM buku WHERE id = $1",
        [id]
    );

    // Memperbarui cache halaman
    revalidatePath("/katalog");
    revalidatePath(`/katalog/${id}`);
    revalidatePath("/");

    // Kembali ke katalog
    redirect("/katalog");
}
