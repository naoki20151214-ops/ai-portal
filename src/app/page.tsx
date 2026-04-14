import { prisma } from "@/lib/prisma";

export default async function Page() {
  const posts = await prisma.post.findMany({
    orderBy: { id: "asc" },
  });

  return (
    <main style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h1>AI情報ポータル</h1>
      <p>Prisma + SQLite 接続テスト</p>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </main>
  );
}
