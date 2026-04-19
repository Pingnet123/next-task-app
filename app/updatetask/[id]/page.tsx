"use client";

import Image from "next/image";
import taskimg from "@/assets/taskimg.png";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/services/supabaseClient";
import Swal from "sweetalert2";
import { useRouter, useParams } from "next/navigation";

export default function Page() {
  const router = useRouter(); // สร้างตัวแปรสำหรับใช้ในการนำทางหน้า
  const { id } = useParams(); // ดึง id ของงานที่ต้องการแก้ไข

  //สร้าง state เพื่อเก็บข้อมูลที่ป้อน และเลือก
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  //ดึงข้อมูลเดิมมาแสดงในฟอร์ม จาก id ที่ส่งมาจากหน้าแสดงข้อมูลทั้งหมด
  useEffect(() => {
    const fetchTask = async () => {
      const { data, error } = await supabase
        .from("task_tb")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error("Error fetching task:", error);
        return;
      }

      if (data) {
        setTitle(data.title);
        setDetail(data.detail);
        setIsCompleted(data.is_completed);
        setImageUrl(data.image_url);
      }
    };

    fetchTask();
  }, []);

  //ฟังก์ชันสำหรับบันทึกข้อมูล
  const handleSaveClick = async () => {
    // Validate ข้อมูลที่ป้อนและเลือก
    if (title.trim() === "" || detail.trim() === "") {
      Swal.fire({
        icon: "warning",
        title: "กรุณากรอกข้อมูลให้ครบถ้วน",
        text: "โปรดป้อน Title, Detail และเลือกภาพก่อนบันทึก",
      });
      return;
    }

    // อัปโหลดรูปภาพไปยัง Supabase Storage ถ้ามีการเลือกภาพ และได้ URL ของภาพกลับมา

    let image_url = ""; //ตัวแปรสำหรับเก็บ URL ของภาพที่อัปโหลด
    if (selectedImage) {
      const { data, error: uploadError } = await supabase.storage
        .from("task_bk")
        .upload(`${Date.now()}_${selectedImage.name}`, selectedImage);

      if (uploadError) {
        Swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาดในการอัปโหลดภาพ",
          text: uploadError.message,
        });
        return;
      }

      // ดึง URL ของภาพที่อัปโหลดมาใช้ในการบันทึกข้อมูล
      const { data: urlData } = supabase.storage
        .from("task_bk")
        .getPublicUrl(data.path);

      image_url = urlData.publicUrl;

      // บันทึกข้อมูลลงใน Supabase Database
      const { error: insertError } = await supabase
        .from("task_tb")
        .update({
          title,
          detail,
          is_completed: isCompleted,
          image_url,
        })
        .eq("id", id);

      if (insertError) {
        Swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาดในการบันทึกแก้ไขข้อมูล",
          text: insertError.message,
        });
        return;
      }

      // แสดง SweetAlert2 เพื่อแจ้งผลการบันทึกข้อมูล
      Swal.fire({
        icon: "success",
        title: "บันทึกข้อมูลสำเร็จ",
        text: "ข้อมูลได้ถูกบันทึกแก้ไขเรียบร้อยแล้ว",
      });
    }else{
        // บันทึกข้อมูลลงใน Supabase Database
      const { error: insertError } = await supabase
        .from("task_tb")
        .update({
          title,
          detail,
          is_completed: isCompleted,
          image_url: imageUrl,
        })
        .eq("id", id);

      if (insertError) {
        Swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาดในการบันทึกแก้ไขข้อมูล",
          text: insertError.message,
        });
        return;
      }

      // แสดง SweetAlert2 เพื่อแจ้งผลการบันทึกข้อมูล
      Swal.fire({
        icon: "success",
        title: "บันทึกข้อมูลสำเร็จ",
        text: "ข้อมูลได้ถูกบันทึกแก้ไขเรียบร้อยแล้ว",
      });

    }

    // ย้อนกลับไปหน้าแสดงข้อมูลทั้งหมด
    router.push("/showalltask");
  };

  //ฟังก์ชันสำหรับล้างข้อมูล
  const handleClearClick = () => {
    setTitle("");
    setDetail("");
    setIsCompleted(false);
    setImageUrl("");
    setSelectedImage(null);
  };

  return (
    <>
      <div className="flex flex-col mt-20 items-center">
        {/* แสดงรูปภาพ */}
        <Image src={taskimg} alt="taskimg" width={100} height={100} />

        {/* แสดงชื่อแอปฯ */}
        <h1 className="text-3xl font-bold mt-4 text-blue-500">
          Manage Task App
        </h1>
        <h1 className="text-3xl font-bold mt-4 text-blue-500">(แก้ไขงาน)</h1>

        {/* ส่วนของการป้อนข้อมูล ้เลือกข้อมูล ปุ่มบันทึกข้อมูล และล้างข้อมูล */}
        <div className="w-3/6 mt-10 border p-5 rounded-lg shadow-lg flex flex-col">
          <h1 className="text-2xl font-bold mb-5 text-center">
            ➕ แก้ไขงานเก่า ➕
          </h1>

          {/* ป้อนงานที่ทำ */}
          <h1 className="text-lg font-bold mb-2">Title</h1>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            className="p-2 border rounded"
          />

          {/* ป้อนรายละเอียดงานที่ทำ */}
          <h1 className="text-lg font-bold mb-2 mt-4">Description</h1>
          <textarea
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            className="p-2 border rounded"
            rows={4}
          />

          {/* เลือกรูปภาพ */}
          <h1 className="text-lg font-bold mb-2 mt-4">Image</h1>
          <input
            id="selectimage"
            type="file"
            accept="image/*"
            className="p-2 border rounded hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setSelectedImage(e.target.files[0]);
                setImageUrl(URL.createObjectURL(e.target.files[0]));
              }
            }}
          />
          <label
            htmlFor="selectimage"
            className="p-2 border rounded cursor-pointer w-30 bg-blue-500 text-white text-center"
          >
            เลือกรูปภาพ
          </label>
          {/* แสดงรูปภาพที่เลือก */}
          {imageUrl && (
            <div className="mt-4">
              <h2 className="text-lg font-bold mb-2">รูปภาพที่เลือก</h2>
              <Image
                src={imageUrl}
                alt="Selected Image"
                width={200}
                height={200}
              />
            </div>
          )}

          {/* เลือกสถานะเสร็จ ยังไม่เสร็จ */}
          <h1 className="text-lg font-bold mb-2 mt-4">Status</h1>
          <select
            className="p-2 border rounded"
            value={isCompleted ? "เสร็จ" : "ยังไม่เสร็จ"}
            onChange={(e) => setIsCompleted(e.target.value === "เสร็จ")}
          >
            <option value="เสร็จ">เสร็จ ✅</option>
            <option value="ยังไม่เสร็จ">ยังไม่เสร็จ ❌</option>
          </select>

          {/* ปุ่มบันทึกข้อมูล */}
          <button
            className="p-2 bg-green-500 text-white rounded mt-4 cursor-pointer"
            onClick={handleSaveClick}
          >
            บันทึกแก้ไขข้อมูล
          </button>

          {/* ปุ่มล้างข้อมูล */}
          <button
            className="p-2 bg-red-500 text-white rounded mt-2 cursor-pointer"
            onClick={handleClearClick}
          >
            ล้างข้อมูล
          </button>
        </div>

        {/* ลิงค์ไปกลับไปหน้าแสดงข้อมูลทั้งหมด */}
        <Link href="/showalltask" className="mt-5 text-blue-500">
          กลับไปหน้าแสดงข้อมูลทั้งหมด
        </Link>
      </div>
    </>
  );
}
