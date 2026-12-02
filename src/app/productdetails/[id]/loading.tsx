export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 animate-pulse">
      <div className="mb-8 flex gap-3">
        <div className="h-4 w-12 rounded bg-gray-200" />
        <div className="h-4 w-4 rounded bg-gray-200" />
        <div className="h-4 w-28 rounded bg-gray-200" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[460px_1fr]">
        {/* Gallery */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="h-[350px] rounded-xl bg-gray-200" />
          <div className="mt-5 flex gap-3">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-20 w-20 rounded-lg bg-gray-200"
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="rounded-2xl border bg-white p-8 shadow-sm">
          <div className="mb-4 h-7 w-3/4 rounded bg-gray-200" />
          <div className="mb-5 h-5 w-32 rounded bg-gray-200" />
          <div className="mb-6 h-6 w-40 rounded bg-gray-200" />

          <div className="mb-3 h-4 w-full rounded bg-gray-200" />
          <div className="mb-3 h-4 w-5/6 rounded bg-gray-200" />
          <div className="mb-8 h-4 w-2/3 rounded bg-gray-200" />

          <div className="mb-6 h-12 w-full rounded-xl bg-gray-200" />
          <div className="h-12 w-full rounded-xl bg-gray-200" />
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-12 rounded-2xl border bg-white p-8 shadow-sm">
        <div className="mb-8 h-6 w-40 rounded bg-gray-200" />
        <div className="mb-3 h-4 w-full rounded bg-gray-200" />
        <div className="h-4 w-5/6 rounded bg-gray-200" />
      </div>

      {/* Related Products */}
      <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="rounded-2xl border p-4">
            <div className="mb-4 h-48 rounded-xl bg-gray-200" />
            <div className="mb-3 h-4 w-3/4 rounded bg-gray-200" />
            <div className="h-4 w-1/2 rounded bg-gray-200" />
          </div>
        ))}
      </div>
    </div>
  );
}