import Image from "next/image";
import  taskimg from "@/assets/taskimg.png";
import Link from "next/link";

export default function Page() {
  return (
    <>
      <div className="flex flex-col mt-20 items-center">
        {/* แสดงรูปภาพ */}
        <Image src={taskimg} alt="taskimg" width={200} height={200}/>
        <Image src={"https://www.sau.ac.th/th/PIC_S/444.png" }
                alt="sau" width={120} height={120}/>

        {/* แสดงชื่อแอปฯ */}
        <h1 className="text-3xl font-bold mt-4 text-blue-500">
          Manage Task App
        </h1>

        {/* ปุ่มเข้าใช้งาน */}
        <Link href="/showalltask" className="w-1/4 py-5 bg-blue-500 mt-5 text-center text-white rounded text-xl font-bold">
          เข้าใช้งาน
        </Link> 

      </div>
    </>
  );
}
