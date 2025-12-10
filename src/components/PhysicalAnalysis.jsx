import MapAnalysis from "./MapAnalysis";

import FloorChartSelector from "../components/charts/FloorChartSelector";
import GhedmatChartSelector from "../components/charts/GhedmatChartSelector";
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import { useState } from "react";
import { FaCity, FaChartBar, FaLightbulb } from "react-icons/fa";

function PhysicalAnalysis() {
  const [selectedComponent, setSelectedComponent] = useState("ghemat");
  const [chartType, setChartType] = useState("bar");
  return (
    <section className="w-full  ">
      <motion.div
        className=" "
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="col-span-1 lg:grid grid-cols-6 lg:gap-4 md:col-span-1 h-full ">
          <div className="border col-span-4 bg-white/50 backdrop-blur-md rounded-2xl shadow-lg pb-6 sm:px-4 md:px-4 p-5 mt-3 ">
            <h3 className="text-3xl  w-full flex flex-row-reverse items-center text-right justify-end gap-2 font-modam font-extrabold text-[var(--text)] mb-4 leading-snug">
              محله شریعتی؛ گذر از فرسودگی در دل یک بافت تاریخی زنده
              <span className="">
                {" "}
                <FaCity size={28} />
              </span>
            </h3>
            <div className=" md:leading-loose  whitespace-pre-line lg:leading-loose   text-justify text-base ">
              <p className="font-modam text-base md:leading-loose lg:leading-loos text-gray-800 ">
                محله شریعتی{" "}
                <strong className="text-red-900">
                  با ساختاری متراکم و بافتی تاریخی
                </strong>{" "}
                (در عین حال فرسوده) یکی از قدیمی ترین محلات شهر بجنورد به شمار
                می‌رود. کالبد محله عمدتاً شامل قطعات تک‌ واحدی، ویلایی با نمای
                سنگی یا بدون نماست که نوعی ناهماهنگی بصری و فقدان هویت معماری
                یکپارچه در سطح محله ایجاد کرده است.
              </p>
            </div>
            {/* باکس ۲: واقعیت آماری */}
            <div className="bg-white/40 border-r-4 border-[var(--sidebar)] shadow-md mb-2 mt-2 p-2">
              <p className="font-modam text-base md:leading-loose lg:leading-loose text-gray-800  text-justify  ">
                <span className="font-bold flex gap-1 text-base text-[var(--sidebar)]">
                  <FaChartBar size={22} className="text-[var(--sidebar)]" />
                  واقعیت آماری:
                </span>
                بر اساس آمار موجود، بیش از <strong>۵۰٪</strong> قطعات مسکونی
                محله شریعتی شمالی  <strong>
                  بالای ۳۰ سال قدمت دارند که عمدتاً در بخش شمالی واقع شده‌اند؛
                  از
                </strong>                                                                                                                                                    
                جمله 689 قطعه ۳۰ تا ۵۰ ساله، ۱۵۰ قطعه غیرقابل سکونت و ۶۱ زمین
                بایر. همچنین حدود ۳۰٪ از قطعات <strong>بین ۱۵ تا ۳۰ سال</strong>{" "}
                عمر دارند و بیشتر در{" "}
                <strong className="text-yellow-800"> بخش جنوبی</strong>، نزدیک
                چهارراه امیریه قرار گرفته ‌اند. این آمار بیانگر فرسودگی بالای
                کالبدی و ضرورت مداخلات نوسازی در محله است.
              </p>
            </div>

            <p className="font-modam text-base md:leading-loose lg:leading-loose text-gray-800  text-justify ">
              با این حال با وجود ۲۹ پروژه در حال احداث، پویایی نسبی در حوزه ساخت
              ‌و ساز نیز قابل مشاهده است. ساخت و سازهای دهه اخیر عمدتاً شامل بنا
              هایی سه تا چهار طبقه ‌اند که آغاز{" "}
              <strong>دوره ‌ای از گذار</strong> تدریجی از بافت سنتی به سوی
              معماری نوین را نشان می‌دهد. با این حال، <strong>روند نوسازی همچنان بسیار
              کند</strong> پیش می‌رود، به طوری که کمتر از ۵ درصد از نوسازی‌ ها به ‌صورت
              فعال در جریان است. این موضوع لزوم تدوین برنامه‌ های هدفمند برای
              تحریک فرایند نوسازی و بازآفرینی را در این محله دوچندان می‌کند.
            </p>
          </div>

          <motion.div
            className="flex- flex-col gap-3 border col-span-2  bg-white/50 backdrop-blur-md rounded-2xl shadow-lg mt-3  sm:px-4 md:px-4 "
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {/* دکمه‌ها و سلکت نوع نمودار */}
            <div className="flex flex-row justify-between gap-2 lg:max-w-[660px] mx-auto  px-4 sm:px-6 md:px-10 mt-5">
              {/* دکمه‌ها - در یک طرف */}
              <div className="flex gap-1 w-full ">
                {[
                  { label: "قدمت", value: "ghemat" },
                  { label: "طبقات", value: "tabaghat" },
                ].map((btn) => (
                  <Button
                    key={btn.value}
                    onClick={() => setSelectedComponent(btn.value)}
                    variant={
                      selectedComponent === btn.value ? "default" : "outline"
                    }
                    className="w-30 text-sm sm:text-base"
                  >
                    {btn.label}
                  </Button>
                ))}
              </div>

              {/* سلکت - در سمت دیگر */}
              <div className="w-full grid  justify-end">
                <select
                  value={chartType}
                  onChange={(e) => setChartType(e.target.value)}
                  className=" h-10 px-1 py-1 rounded-xl   self-end text-sm sm:text-base font-medium text-white bg-[var(--text)] hover:bg-[var(--sidebar)] transition"
                >
                  <option value="bar">نمودار میله‌ای</option>
                  <option value="line">نمودار خطی</option>
                  <option value="pie">نمودار دایره‌ای</option>
                </select>
              </div>
            </div>

            {/* نمایش نمودار انتخاب‌شده */}
            <div className="w-full lg:max-w-[600px] mx-auto ">
              {selectedComponent === "tabaghat" && (
                <FloorChartSelector chartType={chartType} />
              )}

              {selectedComponent === "ghemat" && (
                <GhedmatChartSelector chartType={chartType} />
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="col-span-1 md:col-span-2 shadow-md mt-3"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <MapAnalysis />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default PhysicalAnalysis;
