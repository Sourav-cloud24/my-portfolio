
import React from 'react'

const ResumeCard = ({icon, date, title, description}) => {
  return (
    <div className='w-[57vw] sm:w-[27vw] rounded-2xl border-gray-200 bg-gray-900  p-4 flex gap-7'>
        <div className='text-2xl sm:text-4xl'>
            {icon}
        </div>
        <div>
            {date && <span className='px-2 py-0.5 sm:px-3.5 sm:py-1 bg-white text-black rounded-2xl text-[12px] md:text-[15px]'>{date}</span>}
            <p className='text-lg font-bold pt-1.5'>{title}</p>
            <p className='text-[10px] sm:text-[15px] pt-2.5'>{description}</p>
        </div>
    </div>
  )
}

export default ResumeCard