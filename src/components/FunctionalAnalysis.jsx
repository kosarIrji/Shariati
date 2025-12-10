import FunctionalPieChart from "./charts/FunctionalPieChart";
import MapFunctionalAnalysis from "./MapFunctionalAnalysis";
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import Details from "../components/config/details.json";

export default function FunctionalAnalysis() {
  return (
    <motion.div
      className="grid w-full lg-grid-cols-3 mt-3  lg:mb-5 gap-3"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      {/* ستون 1: متن و نمودار */}
      <div className="lg:col-span-2 col-span-3  border bg-white/40 backdrop-blur-md  rounded-2xl shadow-sm p-5   text-xl w-full">
        <h3 className="text-3xl sm:text-2xl   w-full flex flex-row-reverse aling-centeritems-center text-right justify-end gap-2  font-modam font-extrabold   text-[var(--text)] mb-4 leading-snug ">
          تحلیل عملکردی محله شریعتی؛ از هسته تاریخی تا قطب خدمات شهری بجنورد
          <span>
            <Layers size={28} />
          </span>
        </h3>
        <p className="md:leading-loose  whitespace-pre-line lg:leading-loose font-modam  text-justify text-base  ">
          محله شریعتی از منظر عملکردی، یکی از هسته ‌های{" "}
          <strong className="text-green-900">فعال، تاریخی و فرامحله ای</strong>{" "}
          به شمار می‌آید. تراکم بالای کاربری ‌های تجاری و مختلط در راستای معابر
          اصلی، به ‌ویژه در محورهای پرتردد، باعث شکل‌گیری یک ساختار
          <strong className="to-blue-900"> اقتصادی- خدماتی</strong> پویا در سطح
          محله شده است. افزون بر آن، استقرار نهاد های کلیدی نظیر اداره آموزش و
          پرورش ، شهرداری منطقه یک و بیمارستان امام رضا ، کارکرد های{" "}
          <strong className="ring-offset-gray-800">اداری و درمانی</strong> مهمی
          به محله افزوده و نقش آن را در ساختار عملکردی شهر تقویت کرده است. این
          سطح از تنوع و تراکم کاربری‌ ها، دسترسی بالای ساکنان و شهروندان به
          خدمات مختلف شهری را به‌ دنبال دارد و موجب ارتقاء ارزش ملک{" "}
          <strong className="text-green-800"></strong>، به ‌ویژه در کاربری ‌های
          تجاری، نسبت به سایر محلات مجاور شده است.
        </p>
        {/* باکس ۳: نکته کلیدی */}
        <div className="bg-white/40  border-r-4 border-blue-500 shadow-md p-1 mt-3">
          <h4 className="flex gap-2 text-blue-600">
            {/* <FaLightbulb size={22} className="text-blue-600" /> */}
            <span className="font-bold text-base">🔍 نکته مهم:</span>
          </h4>
          <p className="font-modam text-[15px] md:leading-loose lg:leading-loose text-gray-800  ">
            قرار گرفتن در جوار بازار قدیمی <strong className="text-green-800">سبزه‌ میدان</strong> و پیوستگی با <strong className="text-orange-800"> بافت تاریخی شهر</strong>   شهر، یکی از مهم‌ترین ویژگی ‌های عملکردی این محدوده به ‌شمار می‌رود؛
            که این محله را به یکی از <strong>فعال‌ترین و کارآمدترین</strong> نقاط شهری بجنورد
            تبدیل کرده است.
          </p>
        </div>
      </div>
      <div className="col-span-3 lg:col-span-1 border bg-white/40 backdrop-blur-md  rounded-2xl shadow-sm pl-5 pr-5 pt-5   text-xl w-full">
        <FunctionalPieChart />
      </div>

      {/* ستون 2 و 3: نقشه */}
      <motion.div
        className="col-span-3 shadow-md rounded-xl"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <MapFunctionalAnalysis />
      </motion.div>
    </motion.div>
  );
}
