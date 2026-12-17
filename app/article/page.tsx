//お店・記事一覧
import { genres } from "@/data/sliderGenre";

type Genre = {
  params: Promise<{
    genre: string;
  }>;
};

export default async function GenrePage({
  params,
}: Genre) {
  const { genre } = await params;

  const currentGenre = genres.find(
    (item) => item.slug === genre
  );

  if (!currentGenre) {
    return (
      <main className="mx-auto max-w-6xl px-6 py-20">
        <h1 className="text-3xl font-bold">
          ジャンルが見つかりません
        </h1>
      </main>
    )
  };


return (
  <main className="mx-auto max-w-6xl px-6 py-16">
    <section className="mb-12">
      <p className="mb-3 text-5xl">
        {currentGenre.emoji}
      </p>

      <h1 className="text-4xl font-bold">
        {currentGenre.name}
      </h1>

      <p className="mt-4 text-gray-600">
        {currentGenre.description}
      </p>
    </section>

    <section>
      <h2 className="mb-6 text-2xl font-bold">
        おすすめのお店
      </h2>

      <div className="rounded-xl border p-8 text-center text-gray-500">
        ここにおすすめのお店を表示します。
      </div>

    </section>
  </main>
);
}
