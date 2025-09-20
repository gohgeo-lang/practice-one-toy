import Header from "../components/Header.jsx";

export default function Home() {
  return (
    <div>
      <Header />

      <div className="flex flex-col pt-30 justify-center items-center">
        <div className="flex flex-col justify-center items-center bg-gray-100 gap-1 w-[400px] h-[500px] p-5">
          <p className="text-3xl text-gray-300 font-bold">
            브랜드의 핵심철학 또는 슬로건
          </p>
          <p className="text-lg text-gray-300">
            함께 사용하려는 카피를 적어보자
          </p>
        </div>
      </div>
    </div>
  );
}
