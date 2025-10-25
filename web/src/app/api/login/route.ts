import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json();
  const users = [
    { id: "1", name: "Alice", email: "alice@example.com", role: "user", password: "pass123" },
    { id: "2", name: "Admin", email: "admin@example.com", role: "admin", password: "admin123" },
  ];
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

  const res = NextResponse.json({ id: user.id, name: user.name, email: user.email, role: user.role });
  res.cookies.set("role", user.role, { httpOnly: true, path: "/" });
  res.cookies.set("user", JSON.stringify({ id: user.id, name: user.name, email: user.email }), { path: "/" });
  return res;
}
