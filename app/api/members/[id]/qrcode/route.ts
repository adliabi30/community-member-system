import { NextResponse } from "next/server";
import QRCode from "qrcode";
import { getServerAuthSession, isStaffRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: { id: string } },
) {
  const session = await getServerAuthSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const isAllowed =
    isStaffRole(session.user.role) || session.user.memberId === params.id;
  if (!isAllowed) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const member = await prisma.member.findUnique({
    where: { id: params.id },
    select: { id: true, memberCode: true, fullName: true, qrToken: true },
  });

  if (!member) {
    return NextResponse.json({ error: "Anggota tidak ditemukan." }, { status: 404 });
  }

  const payload = JSON.stringify({
    token: member.qrToken,
    code: member.memberCode,
  });

  const { searchParams } = new URL(request.url);
  if (searchParams.get("format") === "json") {
    const dataUrl = await QRCode.toDataURL(payload, {
      width: 320,
      margin: 2,
      color: { dark: "#073b3a", light: "#ffffff" },
    });
    return NextResponse.json({
      memberCode: member.memberCode,
      fullName: member.fullName,
      qrToken: member.qrToken,
      dataUrl,
    });
  }

  const pngBuffer = await QRCode.toBuffer(payload, {
    width: 320,
    margin: 2,
    color: { dark: "#073b3a", light: "#ffffff" },
  });

  return new NextResponse(new Uint8Array(pngBuffer), {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "private, max-age=3600",
    },
  });
}
