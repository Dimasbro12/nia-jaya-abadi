import { NextRequest, NextResponse } from "next/server";
import { isRequestAuthenticated } from "@/lib/admin-auth";
import { getRfqStorageMode, listRfqs, saveRfqs } from "@/lib/rfq-storage";
import { RfqMessage } from "@/data/products";

export async function GET() {
  if (!(await isRequestAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const items = await listRfqs();
    return NextResponse.json({
      items,
      storageMode: getRfqStorageMode(),
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal memuat daftar RFQ dari server." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const institution = String(body.institution || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const category = String(body.category || "Umum").trim();
    const itemsText = String(body.items || "").trim();

    if (!name || !institution || !phone || !itemsText) {
      return NextResponse.json(
        { error: "Nama, Instansi, Nomor WA, dan Detail Kebutuhan wajib diisi." },
        { status: 400 }
      );
    }

    const now = new Date();
    const wita = new Date(now.getTime() + 8 * 60 * 60 * 1000);
    const createdAt = `${wita.getUTCFullYear()}-${String(
      wita.getUTCMonth() + 1
    ).padStart(2, "0")}-${String(wita.getUTCDate()).padStart(2, "0")} ${String(
      wita.getUTCHours()
    ).padStart(2, "0")}:${String(wita.getUTCMinutes()).padStart(2, "0")} WITA`;

    const newRfq: RfqMessage = {
      id: `RFQ-${wita.getUTCFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`,
      createdAt,
      name,
      institution,
      phone,
      email,
      category,
      items: itemsText,
      status: "Baru",
    };

    const existing = await listRfqs();
    await saveRfqs([newRfq, ...existing].slice(0, 500));

    return NextResponse.json(
      { item: newRfq, storageMode: getRfqStorageMode() },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan permintaan penawaran." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  if (!(await isRequestAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    const status = String(body.status || "").trim() as RfqMessage["status"];
    if (!id || !["Baru", "Diproses", "Selesai"].includes(status)) {
      return NextResponse.json({ error: "Data status tidak valid." }, { status: 400 });
    }

    const existing = await listRfqs();
    const updated = existing.map((r) => (r.id === id ? { ...r, status } : r));
    await saveRfqs(updated);
    return NextResponse.json({ items: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui status RFQ." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!(await isRequestAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = String(searchParams.get("id") || "").trim();
    if (!id) {
      return NextResponse.json({ error: "ID RFQ wajib diisi." }, { status: 400 });
    }

    const existing = await listRfqs();
    const updated = existing.filter((r) => r.id !== id);
    await saveRfqs(updated);
    return NextResponse.json({ items: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal menghapus RFQ." },
      { status: 500 }
    );
  }
}
