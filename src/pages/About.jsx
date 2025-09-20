import Header from "../components/Header.jsx";

export default function About() {
  return (
    <>
      <Header />
      <div className="flex justify-center pt-20">
        <div className="left-0 right-0 m-10 mb-20 flex bg-stone-200 w-[300px] justify-center p-5 text-3xl font-bold text-white rounded-3xl">
          브랜드 스토리
        </div>
      </div>

      <section className="relative flex justify-center pb-20">
        <ul className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-10">
          <li className="mb-2 bg-stone-100 px-40 py-30 rounded-2xl hover:scale-[1.05] duration-300 hover:shadow-xl">
            브랜드 핵심가치1
          </li>
          <li className="mb-2 bg-stone-100 px-40 py-30 rounded-2xl hover:scale-[1.05] duration-300 hover:shadow-xl">
            브랜드 핵심가치2
          </li>
          <li className="mb-2 bg-stone-100 px-40 py-30 rounded-2xl hover:scale-[1.05] duration-300 hover:shadow-xl">
            브랜드 핵심가치3
          </li>
          <li className="mb-2 bg-stone-100 px-40 py-30 rounded-2xl hover:scale-[1.05] duration-300 hover:shadow-xl">
            브랜드 핵심가치4
          </li>
        </ul>
      </section>
    </>
  );
}
