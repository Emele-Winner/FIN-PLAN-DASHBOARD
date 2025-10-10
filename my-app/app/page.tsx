import Image from "next/image";
import StackedBarChart from "@/components/barchart";

export default function Home() {
  return (
    <body className="bg-slate-100">
      <header className="w-full fixed p-5 bg-slate-100 flex items-center">
        <div id="logo">
          <Image src="/logo.png" alt="Logo" width={30} height={30} />
        </div>
        <div id="centre" className="flex items-center justify-between">
          <h1 className="font-bold">
            Hello, Alex!
            <br />
            <p className="font-normal">Teacher</p>
          </h1>
          <div className="flex items-center">
            <input
              type="search"
              className="text-sm bg-white rounded-lg h-6 pt-4 pb-4 p-3"
              placeholder="Search..."
            />
            <Image
              src="/search.svg"
              alt="search"
              width={30}
              height={30}
              className="absolute ml-38 h-6"
            />
            <Image
              id="timeline"
              src="/timeline.svg"
              alt="timeline"
              width={30}
              height={30}
              className="h-8 ml-2 rounded-lg bg-white border-solid p-1"
            />
          </div>
        </div>
        <div id="right"></div>
      </header>

      <br />

      <main className="mt-15 flex m-5">
        <div id="logo" className="flex h-full fixed flex-col">
          {[
            { src: "/sensor.svg", alt: "readings" },
            { src: "/bar_chart.svg", alt: "charts" },
            { src: "/adventures.svg", alt: "Logs" },
            { src: "/box.svg", alt: "new tab" },
            { src: "/add_user.svg", alt: "new user" },
            { src: "/services.svg", alt: "services" },
          ].map((icon, i) => (
            <button
              key={i}
              className="rounded-lg bg-white border-solid p-0.5 transition-all duration-300 hover:bg-slate-200 hover:scale-110 hover:shadow-md active:scale-95 mt-5 first:mt-0"
            >
              <Image src={icon.src} alt={icon.alt} width={30} height={30} />
            </button>
          ))}
        </div>

        <div id="main_cont" className="flex flex-col">
          <div id="info" className="flex justify-between">
            <div className="pl-2 pb-3 pt-3 rounded-3xl bg-white border-solid shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.01]">
              <p className="flex items-center justify-between mr-2 text-gray-500 text-sm">
                Total Balance{" "}
                <Image src="/kebab.png" alt="menu" width={30} height={30} />
              </p>
              <h1 className="mb-1 text-3xl font-medium">$145,000</h1>
              <br />
              <p className="flex text-gray-500 text-sm">
                Available spend:{" "}
                <span className="ml-1 font-bold text-black">$30,000</span>
              </p>
              <div className="flex w-full justify-between">
                <button className="btn-black">Transfer</button>
                <button className="btn-white">Withdraw</button>
              </div>
            </div>

            <div className="pl-2 pt-3 pb-3 rounded-3xl bg-white border-solid shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.01]">
              <p className="flex items-center justify-between mr-2 text-gray-500 text-sm">
                Total transaction
                <Image src="/kebab.png" alt="menu" width={30} height={30} />
              </p>
              <h1 className="mb-1 text-3xl font-medium">57</h1>
              <br />
              <p className="flex text-gray-500 text-sm">
                Pending Transaction:{" "}
                <span className="ml-1 font-bold text-black">10</span>
              </p>
              <div className="flex w-full justify-between">
                <button className="btn-black">Success</button>
                <button className="btn-white">Pending</button>
              </div>
            </div>

            <div className="pl-2 pb-3 pt-3 rounded-3xl bg-white border-solid shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.01]">
              <p className="flex items-center justify-between mr-2 text-gray-500 text-sm">
                Total Spend
                <Image src="/kebab.png" alt="menu" width={30} height={30} />
              </p>
              <h1 className="text-3xl font-medium mb-1">$115,000</h1>
              <br />
              <p className="flex text-gray-500 text-sm">
                Available spend:{" "}
                <span className="ml-1 font-bold text-black">$95,000</span>
              </p>
              <div className="flex w-full justify-between">
                <button className="btn-black">Inhouse</button>
                <button className="btn-white">Others</button>
              </div>
            </div>
          </div>

          <br />

          <div className="relative pl-3 pr-3 h-50 w-full rounded-xl bg-white shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-indigo-500/20">
            <div className="flex items-center justify-between">
              <h1 className="pl-2 font-semibold pb-2 pt-3">
                Earning Overview
              </h1>
              <button className="flex items-center justify-between border p-2 rounded-sm border-gray-400 h-fit font-light text-xs transition-all duration-300 hover:bg-slate-100 hover:shadow-sm">
                Monthly
                <svg
                  className="h-4 w-4 ml-1 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </button>
            </div>
            <StackedBarChart />
          </div>

          <br />

          <div id="access" className="flex justify-between">

            <div className="pl-2 pb-4 pt-3 rounded-3xl bg-white border-solid shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.01]">
              <h1 className="flex items-center justify-between mr-2 text-xl">
                Major Expenses
                <Image src="/kebab.png" alt="menu" width={30} height={30} />
              </h1>
              <div className="flex">
                <button className="btn-black-rounded">Accessories</button>
                <button className="btn-gray">Foods</button>
                <button className="btn-gray">Payments</button>
                <button className="btn-gray">Tax</button>
              </div>
              <div>
                <h2 className="text-gray-500 pb-1 text-base">Accessories</h2>
                <h1 className="text-2xl pb-1">$10,254</h1>
                <div className="flex items-baseline">
                  <p className="text-gray-500 flex mr-10">
                    Average:{" "}
                    <span className="ml-1 font-bold text-black">$10,000</span>
                  </p>
                  <div className="bg-gray-300 mr-1 p-3 pt-8 rounded-lg h-6"></div>
                  <div className="bg-black mr-1 p-3 pt-12 rounded-lg h-6"></div>
                  <div className="bg-gray-300 mr-1 p-3 pt-15 rounded-lg h-6"></div>
                  <div className="bg-gray-300 mr-1 p-3 pt-4 rounded-lg h-6"></div>
                  <div className="bg-gray-300 mr-1 p-3 pt-18 rounded-lg h-6"></div>
                </div>
              </div>
            </div>

            <div className="pl-2 pb-4 pt-3 rounded-3xl bg-white border-solid shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.01]">
              <h1 className="flex items-center justify-between mr-2 text-xl">
                Asset Evaluation
                <Image src="/kebab.png" alt="menu" width={30} height={30} />
              </h1>
              <div className="flex h-4 mt-2 bg-gray-300 rounded-full overflow-hidden shadow-sm">
                <div className="h-4 w-1/3 bg-black rounded-full transition-all duration-500"></div>
                <div className="h-4 w-1/3 bg-gray-200 transition-all duration-500"></div>
                <div className="h-4 w-1/3 bg-gray-300 transition-all duration-500"></div>
              </div>
              <br />
            </div>
          </div>
        </div>
      </main>
      <footer></footer>
    </body>
  );
}
