export default function Page() {
  return (
    <main className="min-h-screen bg-sky-50 px-6 py-16 text-center">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold leading-relaxed text-sky-900 md:text-5xl">
          মিসবাহুল হুদা ওয়াত তারবিয়াহ
          <br />
          ইন্টারন্যাশনাল কওমি মাদরাসা
        </h1>

        <p className="mt-6 text-lg leading-9 text-gray-700">
          কুরআন ও সুন্নাহর আলোকে গড়া প্রজন্ম
        </p>

        <p className="mt-3 text-base text-sky-800">
          আলোকিত শিক্ষা, নৈতিক চরিত্র
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#about"
            className="rounded-lg bg-sky-700 px-6 py-3 font-semibold text-white hover:bg-sky-800"
          >
            আমাদের সম্পর্কে
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-sky-700 px-6 py-3 font-semibold text-sky-800 hover:bg-sky-100"
          >
            যোগাযোগ
          </a>
        </div>

        <section id="about" className="mt-20 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-sky-900">
            আমাদের শিক্ষা কার্যক্রম
          </h2>
          <p className="mt-4 leading-8 text-gray-700">
            দ্বীনি শিক্ষার পাশাপাশি আধুনিক শিক্ষার সমন্বয়ে
            শিশুদের সুন্দর ভবিষ্যৎ গড়াই আমাদের লক্ষ্য।
          </p>
        </section>

        <section id="contact" className="mt-8 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-sky-900">
            যোগাযোগ
          </h2>
          <p className="mt-4 text-gray-700">
            বসপাড়া, বাইতুস সালাম জামে মসজিদ সংলগ্ন, মেহেরপুর।
          </p>
        </section>
      </div>
    </main>
  );
}