import Image from 'next/image'
import React from 'react'

const ProjectCard = ({imgPath, title, description}) => {
  return (
    <div className='mt-9'>
        <Image src={imgPath} width={500} height={500}/>
        <div className='p-2'>
            <p className='text-2xl'>{title}</p>
            <p>{description}</p>
        </div>
    </div>
  )
}

export default ProjectCard