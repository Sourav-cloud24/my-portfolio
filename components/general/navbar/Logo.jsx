import Link from 'next/link';
import React from 'react'
import { LuCodeXml } from "react-icons/lu";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-black">
            <LuCodeXml />
        </div>
        <p>Web Dev</p>
    </Link>
  )
}

export default Logo