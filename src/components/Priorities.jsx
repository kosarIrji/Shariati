import React from "react";
import { TrendingUp } from "lucide-react";
import Details from "../components/config/details.json";

export default function Priorities() {
  return (
    // main component
    <div className="flex flex-col overflow-hidden w-full items-center justify-center pt-3 my-3 border bg-white/50 backdrop-blur-md shadow-md p-4 py-5 rounded-2xl">
      <h3 className="text-3xl sm:text-2xl   w-full flex flex-row-reverse aling-centeritems-center text-right justify-end gap-2 mt-2 font-modam font-extrabold   text-[var(--text)] mb-4 leading-snug ">
        اولویت های سرمایه گذاری محله {Details.alley.name}
        <TrendingUp size={28} />
      </h3>
      {/* itmes container */}
      <div className="w-full p-4  flex flex-col lg:flex-row gap-[10px] justify-evenly xl:justify-center items-center">
        {/* Box 1 */}
        <div className="rounded-xl shadow p-4 flex flex-col items-center justify-between w-full max-w-xs h-[190px] bg-gradient-to-t  from-green-100 via-green-200 to-white">
          <h2 className="text-lg font-bold mb-2 text-gray-800">
          	مشارکت در ساخت
          </h2>
          <p className="text-gray-600 text-center md:mt-5 text-base">
          مشارکت با مالکان برای نوسازی املاک فرسوده، گزینه‌ای <strong>کم ‌ریسک و سودآور</strong> است. 
          </p>
        </div>
        {/* Box 2 */}
        <div
          className="rounded-xl shadow p-4 flex flex-col  items-center justify-between w-full max-w-xs h-[190px] bg-gradient-to-t from-green-700 via-green-600 to-green-800"
        >
          <h2 className="text-lg font-bold mb-2 text-white">
            {" "}
             ‌ریسک سرمایه گذاری
          </h2>
          <p className="text-white text-center md:mt-5 text-base">
          با توجه به روند نوسازی فعال، سرمایه‌گذاری در ساخت ‌و ساز و پروژه ‌های نیمه‌کاره <strong>ریسک پایینی</strong> دارد.
          </p>
        </div>
        {/* Box 3 */}
        <div className="rounded-xl shadow p-4 flex flex-col items-center justify-between w-full max-w-xs h-[190px] bg-gradient-to-t from-green-200 via-green-100 to-green-300">
          <h2 className="text-lg font-bold mb-2 text-gray-900">
          	سرمایه ‌گذاری تجاری
          </h2>
          <p className="text-gray-800 text-center md:mt-5 text-base">
          به ‌دلیل قرارگیری در قلب بازار اصلی شهر، خرید و فروش ملک‌ تجاری در این محله پرتقاضا و پربازده است.
          </p>
        </div>
        {/* Box 3 */}
        <div className="rounded-xl shadow p-4 flex flex-col items-center justify-between w-full max-w-xs h-[190px] bg-gradient-to-t from-green-400 via-green-300 to-green-500">
          <h2 className="text-lg font-bold mb-2 text-gray-900">
          	خرید زمین های خام          </h2>
          <p className="text-gray-800 text-center md:mt-5 text-base">
        خرید زمین خام مناسب <strong>سرمایه‌گذاران بلند مدت با ریسک متوسط </strong>است.
          </p>
        </div>
       
      </div>
    </div>
  );
}
