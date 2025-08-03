import SummaryChart from "./charts/SummryChart";
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Clipboard } from "lucide-react";

export default function Summary() {
  return (
    <section className="relative my-3 border pt-3 h-full bg-white/50 backdrop-blur-sm  rounded-2xl shadow-lg   sm:p-2 ">
      <h3 className="text-3xl pt-5 pr-5  w-full flex flex-row-reverse aling-centeritems-center text-right justify-end gap-2  font-modam font-extrabold   text-[var(--text)] mb-4 leading-snug">
        جمع‌بندی نهایی
        <span>
          <Clipboard size={28} />
        </span>
      </h3>
      <p className="md:leading-loose lg:leading-loose font-modam  text-justify text-base p-5 pt-0">
        شریعتی شمالی یکی از پررفت ‌و آمدترین محله ‌های بجنورد است که به‌ واسطه
        <strong className="text-purple-800"> حضور نهاد های خدماتی</strong>،{" "}
        <strong className="text-purple-800">بازار فعال</strong> ، و <strong className="text-purple-800">دسترسی مناسب
        به معابر اصلی</strong>، نقش مهمی در پویایی شهری ایفا می‌کند. این محله، با وجود
        فرسودگی بافت، از ارزش اقتصادی بالایی در بازار ملک برخوردار است. تقاضای
        بالا برای سکونت و فعالیت اقتصادی، موجب رشد قیمت املاک و افزایش تراکم
        ساخت ‌و ساز شده است.
        <br /> نوسازی اگرچه با سرعت کمی پیش می‌رود، اما پتانسیل بالای سودآوری
        آن، شریعتی شمالی را به<strong className="text-green-800"> گزینه ‌ای مناسب و کم‌ ریسک</strong> برای سرمایه‌گذاری ملکی
        تبدیل کرده است.
        <br />
        <div className=" bg-white/40  border-r-4 border-orange-800 shadow-md mb-1 p-2 ">
          <span className="text-orange-800"> <strong>نتیجه:</strong> </span> با تقویت نوسازی، <strong className="text-red-900">
          بهبود معابر و توسعه فضای سبز</strong>، شریعتی شمالی می‌تواند به یک الگوی موفق
          در بازآفرینی شهری تبدیل شود.
        </div>
      </p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="col-span-2 md:col-span-1"
      >
        <SummaryChart />
      </motion.div>
    </section>
  );
}
