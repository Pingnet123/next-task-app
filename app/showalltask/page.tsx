"use client";

import Image from "next/image";
import taskimg from "@/assets/taskimg.png";
import Link from "next/link";
import { useState, useEffect } from "react";
import { supabase } from "@/services/supabaseClient";
import Swal from "sweetalert2";

// สร้างชนิดข้อมูลใหม่ที่ล้อกับข้อมูลที่เก็บใน Supabase
interface Task {
  id: string;
  created_at: string;
  title: string;
  detail: string;
  is_completed: boolean;
  image_url: string;
  update_at: string;
}

export default function Page() {
  //สร้าง state เพื่อเก็บข้อมูลที่ดึงมาจาก Supabase
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    // ฟังก์ชันสำหรับดึงข้อมูลจาก Supabase
    const fetchTasks = async () => {
      //ดึงข้อมูล
      const { data, error: fetchError } = await supabase
        .from("task_tb")
        .select("*")
        .order("created_at", { ascending: false });
      // ตรวจสอบว่ามี error หรือไม่
      if (fetchError) {
        Swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาดในการดึงข้อมูล",
          text: fetchError.message,
        });
        return;
      }

      // ถ้าไม่มี error ให้เก็บข้อมูลที่ดึงมาใน state
      setTasks(data as Task[]);
    };

    // เรียกใช้ฟังก์ชันดึงข้อมูลให้ทำงาน
    fetchTasks();
  }, []);

  //ฟังก์ชันสำหรับลบข้อมูล
  const handleDeleteClick = async (id: string, image_url: string) => {
    // แสดง SweetAlert2 เพื่อยืนยันการลบ
    const result = await Swal.fire({
      title: "คุณแน่ใจหรือไม่ที่จะลบงานนี้?",
      text: "คุณจะไม่สามารถกู้คืนข้อมูลนี้ได้!",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "ใช่",
      cancelButtonText: "ยกเลิก",
    });

    // ถ้าผู้ใช้ยืนยันการลบ
    if (result.isConfirmed) {
      // ลบข้อมูลออกจาก Table ใน Supabase ------------
      const { error: deleteError } = await supabase
        .from("task_tb")
        .delete()
        .eq("id", id);

      // ตรวจสอบว่ามี error หรือไม่
      if (deleteError) {
        Swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาดในการลบข้อมูล",
          text: deleteError.message,
        });
        return;
      }

      // ลบรูปภาพออกจาก Supabase Storage -----------
      const image_name = image_url.split("/").pop() || "";

      const { error: storageError } = await supabase.storage
        .from("task_bk")
        .remove([image_name]);

      // ตรวจสอบว่ามี error หรือไม่
      if (storageError) {
        Swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาดในการลบรูปภาพ",
          text: storageError.message,
        });
        return;
      }

      // ถ้าลบข้อมูลสําเร็จ แสดง SweetAlert2 แจ้งเตือน
      Swal.fire({
        icon: "success",
        title: "ลบข้อมูลสําเร็จ",
        text: "ข้อมูลของคุณถูกลบเรียบร้อยแล้ว",
      });

      // อัปเดต state เพื่อให้ UI แสดงข้อมูลที่ถูกลบออกไป
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    }
  };

  return (
    <>
      <div className="flex flex-col mt-20 items-center">
        {/* แสดงรูปภาพ */}
        <Image src={taskimg} alt="taskimg" width={200} height={200} />
        <Image
          src={"https://www.sau.ac.th/th/PIC_S/444.png"}
          alt="sau"
          width={120}
          height={120}
        />

        {/* แสดงชื่อแอปฯ */}
        <h1 className="text-3xl font-bold mt-4 text-blue-500">
          Manage Task App
        </h1>
        <h1 className="text-3xl font-bold mt-4 text-blue-500">(งานทั้งหมด)</h1>

        {/* ปุ่มเพิ่ม */}
        <div className="w-4/5 flex justify-end mt-5">
          <Link
            href="/addtask"
            className="w-20 py-2 bg-blue-500 text-center text-white rounded"
          >
            เพิ่มงาน
          </Link>
        </div>

        {/* แสดงข้อมูลทั้งหมดจาก Supabase */}
        <div className="w-4/5 mt-5">
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-300">
                <th className="border py-2">รูป</th>
                <th className="border py-2">Title</th>
                <th className="border py-2">Detail</th>
                <th className="border py-2">Status</th>
                <th className="border py-2">วันที่เพิ่ม</th>
                <th className="border py-2">วันที่แก้ไข</th>
                <th className="border py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td className="border py-2 px-2">
                    <Image
                      src={task.image_url}
                      alt="task image"
                      width={100}
                      height={100}
                      className="object-cover mx-auto"
                    />
                  </td>
                  <td className="border py-2 px-2">{task.title}</td>
                  <td className="border py-2 px-2">{task.detail}</td>
                  <td className="border py-2 px-2 text-center">
                    {task.is_completed == true
                      ? "งานเสร็จแล้ว ✅"
                      : "งานยังไม่เสร็จ ❌"}
                  </td>
                  <td className="border py-2 px-2 text-center">
                    {new Date(task.created_at).toLocaleDateString("th-TH", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </td>
                  <td className="border py-2 px-2 text-center">
                    {new Date(task.update_at).toLocaleDateString("th-TH", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </td>
                  <td className="border py-2 px-2 text-center">
                    <Link
                      href={`/updatetask/${task.id}`}
                      className="text-blue-500"
                    >
                      แก้ไข
                    </Link>{" "}
                    |{" "}
                    <button
                      className="text-red-500 cursor-pointer"
                      onClick={() => handleDeleteClick(task.id, task.image_url)}
                    >
                      ลบ
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ลิงค์ออกจากการทำงานไปหน้าแรก */}
        <Link href="/" className="mt-5 text-blue-500">
          กลับไปหน้าแรก
        </Link>
      </div>
    </>
  );
}
