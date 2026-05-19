"use client"
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Papa from 'papaparse'
import { IconCalendarEvent, IconClock, IconMapPin } from '@tabler/icons-react'

function Index() {
  const [datas, setDatas] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [allImagesLoaded, setAllImagesLoaded] = useState(false);

  const getDriveDirectUrl = (url) => {
    if (!url) return null;

    if (url.includes("drive.google.com/file/d/")) {
      const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
      if (match && match[1]) {
        return `https://drive.google.com/uc?export=view&id=${match[1]}`;
      }
    }
    if (!url.startsWith('http')) {
      return `/${url}`;
    }
    return url;
  }

  useEffect(() => {
    const fetchSheetData = async () => {
      try {
        const response = await fetch(process.env.NEXT_PUBLIC_GOOGLE_SHEETS_CSV_URL);
        const csvText = await response.text();

        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            if (results.data.length > 0) {
              setDatas(results.data.find(row => row.id === process.env.NEXT_PUBLIC_ID_CLIENT) || results.data[0]);
            } else {
              setErrorMsg("Data undangan tidak ditemukan.");
            }
            setIsLoading(false);
          }
        });
      } catch (error) {
        console.error("Error fetching data:", error);
        setErrorMsg("Gagal mengambil data undangan.");
        setIsLoading(false);
      }
    };

    fetchSheetData();
  }, []);

  useEffect(() => {
    const images = Array.from(document.images);
    const unloadedImages = images.filter((img) => !img.complete);

    if (unloadedImages.length > 0) {
      Promise.all(
        unloadedImages.map((img) => {
          return new Promise((resolve) => {
            img.onload = img.onerror = resolve;
          });
        })
      ).then(() => {
        setTimeout(() => setAllImagesLoaded(true), 2000);
      });
    } else {
      setTimeout(() => setAllImagesLoaded(true), 2000);
    }
  }, [datas]);

  const parseDate = (str) => {
    if (!str) return null;
    const [dateparts, timeparts] = str.split(" ");
    const [year, month, day] = dateparts?.split("-") || [];
    const [hours = 0, minutes = 0] = timeparts?.split(":") ?? [];
    return new Date(Date.UTC(+year, +month - 1, +day, +hours, +minutes));
  };

  const d = parseDate(datas?.date_event);
  const dateObject = d || new Date();

  const hours = String(dateObject.getUTCHours()).padStart(2, '0');
  const minutes = String(dateObject.getUTCMinutes()).padStart(2, '0');

  // Animasi Framer Motion
  const floatLeft = {
    animate: { y: [0, -10, 0], rotate: [0, 2, 0] },
    transition: { duration: 5, repeat: Infinity, ease: "easeInOut" }
  };
  const floatRight = {
    animate: { y: [0, -10, 0], rotate: [0, -2, 0] },
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" }
  };
  const float = {
    animate: { y: [0, -10, 0] },
    transition: { duration: 5, repeat: Infinity, ease: "easeInOut" }
  };

  if (isLoading) {
    return <div className="w-full min-h-screen flex items-center justify-center text-[#354b9c] font-blueberry text-2xl bg-white">Loading undangan...</div>;
  }

  if (errorMsg) {
    return <div className="w-full min-h-screen flex items-center justify-center text-[#f2983a] font-lazydog text-xl bg-white">{errorMsg}</div>;
  }

  return (
    <div
      className='w-full min-h-screen flex flex-col justify-center items-center overflow-hidden relative bg-cover bg-center bg-no-repeat py-0 lg:py-10'
      style={{ backgroundImage: "url('/background.png')" }}
    >
      {/* 1. LAYER OVERLAY BACKGROUND UTAMA (Opacity diturunkan agar lebih kalem) */}
      <div className="absolute inset-0 bg-white/40 z-0 pointer-events-none"></div>

      {/* ================= DEKORASI SUDUT (ABSOLUTE) ================= */}
      <motion.div className='absolute z-10 hidden lg:block -top-8 -rotate-15 -left-8 w-[45%] md:w-[30%] lg:w-[25%] max-w-[400px] origin-top-left' {...floatLeft}>
        <Image src="/decor-left.png" alt="Decor Left" width={400} height={400} className='w-full h-auto object-contain' priority />
      </motion.div>

      <motion.div className='absolute z-10 hidden lg:block -top-8 rotate-15 -right-8 w-[45%] md:w-[30%] lg:w-[25%] max-w-[400px] origin-top-right' {...floatRight}>
        <Image src="/decor-right.png" alt="Decor Right" width={400} height={400} className='w-full h-auto object-contain' priority />
      </motion.div>

      <motion.div className='absolute z-10 hidden lg:block -bottom-14 -left-8 w-[55%] md:w-[35%] lg:w-[28%] max-w-[400px] origin-bottom-left' {...floatLeft}>
        <Image src="/prize-left.png" alt="Prize Left" width={400} height={400} className='w-full h-auto object-contain' priority />
      </motion.div>

      <motion.div className='absolute z-10 hidden lg:block -bottom-14 -right-8 w-[55%] md:w-[35%] lg:w-[28%] max-w-[400px] origin-bottom-right' {...floatRight}>
        <Image src="/prize-right.png" alt="Prize Right" width={400} height={400} className='w-full h-auto object-contain' priority />
      </motion.div>

      {/* ================= KOTAK KARTU UTAMA ================= */}
      <div className='w-full min-h-screen flex justify-center items-center overflow-hidden relative z-20'>
        
        {/* 2. LAYER KARTU: Background gambar dihapus, diganti putih transparan (bg-white/85) + efek blur (backdrop-blur-md) */}
        <div className='w-full h-full lg:w-[900px] lg:flex overflow-hidden lg:my-auto lg:border-[#354b9c] lg:border-2 relative z-20 bg-white/85 backdrop-blur-md shadow-2xl' style={{ backgroundImage: "url('/background.png')" }}>

          {/* ----- KOLOM KIRI ----- */}
          <div className='w-full h-full overflow-hidden lg:overflow-visible lg:w-[47.5%] relative flex flex-col justify-center items-center py-12 lg:py-16'>
            
            <div className='text-center font-blueberry mb-4 relative z-30'>
               <p className='text-[#f2983a] text-xl md:text-2xl tracking-widest uppercase'>You Are Invited To</p>
            </div>

            <div className='relative flex w-[280px] h-[280px] lg:w-[300px] lg:h-[300px] mx-auto mb-4'>
              <motion.div className='relative flex w-full h-full z-0 items-center justify-center' {...float}>
                {datas?.image && datas.image !== "" && (
                  <div className="absolute z-10 w-[65%] h-[65%] rounded-full overflow-hidden border-4 border-[#f2983a] shadow-inner bg-white">
                     <Image src={getDriveDirectUrl(datas.image)} fill alt="Foto Acara" className='object-cover' />
                  </div>
                )}
                <Image src="/frame.png" alt="Bingkai" fill className='absolute z-20 object-contain' priority />
              </motion.div>
            </div>

            <div className='text-center font-blueberry relative z-30'>
              <h1 className='text-[#354b9c] text-[48px] lg:text-[56px] leading-none mb-2'>
                {datas?.child_name || "Nama"}
              </h1>
            </div>

            <div className='text-center font-blueberry relative z-30'>
              <h2 className='text-[#f2983a] text-[32px] lg:text-[38px] leading-tight whitespace-pre-line'>
                {datas?.event_title || "Birthday\nParty"}
              </h2>
            </div>
          </div>

          {/* ----- Garis Pemisah ----- */}
          <div className='lg:w-[5%] hidden lg:flex items-center justify-center relative z-10'>
            {/* Kosong */}
          </div>

          {/* ----- KOLOM KANAN ----- */}
          <div className='w-full h-full lg:w-[47.5%] relative overflow-hidden lg:overflow-visible flex items-center justify-center bg-white/25 backdrop-blur-md '>
            <div className='w-full py-16 text-center text-[#354b9c] font-lazydog font-medium z-20 flex flex-col items-center justify-center'>
              
              <p className='px-10 text-xl md:text-2xl mb-2'>{datas?.greetings || "Halo teman-teman semua!"}</p>

              <p className='px-10 pt-2 text-lg md:text-xl'>
                Jangan lupa datang ke acara <span className='font-blueberry text-[#f2983a] tracking-wider'>{datas?.event_title ? datas.event_title.replace("<br>", " ").replace("\n", " ") : "pesta"}</span> yang seru ini ya!
              </p>

              <p className='px-10 pt-4 pb-2 text-lg'>
                Catat tanggal dan waktunya:
              </p>

            <div className='my-6 w-full max-w-[320px] rounded-3xl bg-white/90 backdrop-blur-sm shadow-xl border-4 border-dashed border-[#f2983a] p-5 lg:p-6 transform rotate-1 hover:rotate-0 transition-transform duration-300'>
                <div className='flex flex-col gap-5'>

                  {/* Date */}
                  <div className='flex items-start gap-4'>
                    <div className='flex-shrink-0 w-11 h-11 rounded-full bg-[#f2983a] flex items-center justify-center text-white shadow-md'>
                      <IconCalendarEvent size={24} stroke={2} />
                    </div>
                    <div className='text-left flex flex-col justify-center'>
                      <span className='font-blueberry text-[#f2983a] text-lg tracking-widest leading-none mb-1'>Kapan?</span>
                      <span className='font-lazydog text-[#354b9c] text-lg leading-tight'>
                        {d != null ? d.toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) : "-"}
                      </span>
                    </div>
                  </div>

                  {/* Time */}
                  <div className='flex items-start gap-4'>
                    <div className='flex-shrink-0 w-11 h-11 rounded-full bg-[#354b9c] flex items-center justify-center text-white shadow-md'>
                      <IconClock size={24} stroke={2} />
                    </div>
                    <div className='text-left flex flex-col justify-center'>
                      <span className='font-blueberry text-[#354b9c] text-lg tracking-widest leading-none mb-1'>Jam?</span>
                      <span className='font-lazydog text-[#354b9c] text-lg leading-tight'>
                        {`${hours}:${minutes}`} - seru-seruan selesai!
                      </span>
                    </div>
                  </div>

                  {/* Location */}
                  <div className='flex items-start gap-4'>
                    <div className='flex-shrink-0 w-11 h-11 rounded-full bg-[#f2983a] flex items-center justify-center text-white shadow-md'>
                      <IconMapPin size={24} stroke={2} />
                    </div>
                    <div className='text-left flex flex-col justify-center'>
                      <span className='font-blueberry text-[#f2983a] text-lg tracking-widest leading-none mb-1'>Di Mana?</span>
                      <span className='font-lazydog text-[#354b9c] text-lg leading-tight whitespace-pre-line'>
                        {datas?.address || "-"}
                      </span>
                    </div>
                  </div>

                </div>
              </div>

              {datas?.url_map && (
                <a target='_blank' rel='noopener noreferrer' href={datas.url_map} className='inline-block px-8 py-3 rounded-full bg-[#f2983a] hover:bg-[#354b9c] transition-all font-blueberry tracking-widest text-white my-4 text-lg shadow-md hover:-translate-y-1'>
                  Cek Lokasi Di Sini!
                </a>
              )}

              <p className='px-10 py-2 text-lg md:text-xl'>
                {datas?.closing || "Ditunggu kedatangannya ya!"}
              </p>

              {datas?.enclosure && (
                <p className='px-10 py-2 text-xl font-blueberry tracking-widest text-[#f2983a] mt-2'>
                  {datas.enclosure}
                </p>
              )}
            </div>
          </div>

          {/* Dekorasi Internal */}
          <motion.div className='absolute z-10 -top-8 -rotate-15 -left-8 w-[45%] md:w-[30%] lg:w-[25%] max-w-[160px] origin-top-left' {...floatLeft}>
            <Image src="/decor-left.png" alt="Decor Left" width={160} height={160} className='w-full h-auto object-contain' priority />
          </motion.div>

          <motion.div className='absolute z-10 -top-8 rotate-15 -right-8 w-[45%] md:w-[30%] lg:w-[25%] max-w-[160px] origin-top-right' {...floatRight}>
            <Image src="/decor-right.png" alt="Decor Right" width={160} height={160} className='w-full h-auto object-contain' priority />
          </motion.div>

          <motion.div className='absolute z-10 -bottom-14 -left-8 w-[55%] md:w-[35%] lg:w-[28%] max-w-[160px] origin-bottom-left' {...floatLeft}>
            <Image src="/prize-left.png" alt="Prize Left" width={160} height={160} className='w-full h-auto object-contain' priority />
          </motion.div>

          <motion.div className='absolute z-10 -bottom-14 -right-8 w-[55%] md:w-[35%] lg:w-[28%] max-w-[160px] origin-bottom-right' {...floatRight}>
            <Image src="/prize-right.png" alt="Prize Right" width={160} height={160} className='w-full h-auto object-contain' priority />
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Index