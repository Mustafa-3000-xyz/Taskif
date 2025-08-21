import { motion } from "framer-motion"
// ============================================ //
export default function Explain({ setIsExplain }) {
    function handle_Out() {
        setIsExplain(false);
    }

    return <div className="position-fixed p-3 top-0 start-0 w-100 h-100 z-3 d-flex justify-content-center align-items-center" style={{ backgroundColor: "#0000005e" }}>
        <motion.div
            initial={{
                scale: 0.3,
                opacity: .3,
            }}

            animate={{
                scale: 1,
                opacity: 1,
            }}

            exit={{
                scale: 0.5,
                opacity: 0,
            }}

            className="bg-light w-100 p-3 rounded-2"
            style={{ maxWidth: 500, height: 300 }}
        >
            <div className="text-end mb-3">
                <i onClick={handle_Out} className="fa-solid fa-xmark text-danger fs-3 cursor-pointer"></i>
            </div>

            <div className="overflow-auto h-75">
                <p style={{ direction: 'rtl' }}>
                    هدف الموقع انك تسجل مهام , كتابة ملحوظات , كتابة أهداف وكمان فيه Store تقدر تشتري من خلالو بعض الحاجات الي ممكن تحتجها وعلشان تقدر تشتري لازم تجمع فلوس الي بتجبها عن طريق تحقيق المهام وفيه حاجات جوه Store بتشتريها بعملة Diamond الي بتجمعها عن طريق تحقيقك المهام وفيه صفحة Settings جواها بيكون فيه بعض الاعدادات الخاصة بالموقع هتلاقيه فيه حاجه اسمها Formatting ده وظفتها ان هي تظبط ترتيب تاريخ المهام وعندك نوعين من Formatting النوع الاول اسمو Format From First Mission وده بيجيب التاريخ الي في اول مهمه ويروح للتاريخ الي بعديه ويحطو في المهمه التانيه ويجيب التاريخ الي في المهمه التانيه ويروح للتاريخ الي بعديه ويحطو في المهمه التالته وهكذا ...
                    إنما النوع التاني اسمو Format From Today وده شبة فكرة النوع الاول بس الفرق ان هو بيبدأ من التاريخ بتاع اليوم الي انت فيه ..
                </p>

                <hr />

                <p>
                    The purpose of the website is to let you record tasks, write notes, set goals, and it also has a Store where you can buy some items you might need, to make purchases you need to collect money which you earn by completing tasks, some items in the Store can be bought with Diamonds which is a currency you gain by achieving tasks, there is also a Settings page that includes various site options, inside it you will find something called Formatting which is used to adjust the scheduling of task dates, there are two types of Formatting, the first is called Format From First Mission which takes the date from the first task and moves it to the next task then takes that date and assigns it to the following task and so on, the second is called Format From Today which works similarly to the first type but the difference is that it starts from today’s date instead of the first task’s date.

                </p>
            </div>
        </motion.div>
    </div>
}