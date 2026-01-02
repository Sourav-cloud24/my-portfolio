import Header from '@/components/general/Header'
import React from 'react'
import ProjectCard from './ProjectCard'
import p1 from "../../../public/images/p1.webp"
import p2 from "../../../public/images/p2.webp"
import p3 from "../../../public/images/p3.webp"
import p4 from "../../../public/images/p4.webp"

const ProjectSection = () => {
  return (
    <section id='projects'>
        <Header title="Recent Projects"/>
        <div className='w-[90%] sm:w-[60%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-3 my-4'>
        <ProjectCard imgPath={p1} title="Modern Landing Page" description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt veritatis laudantium deleniti culpa minima, officiis quia architecto saepe fuga aspernatur modi."/>
        <ProjectCard imgPath={p2} title="Modern Landing Page" description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt veritatis laudantium deleniti culpa minima, officiis quia architecto saepe fuga aspernatur modi."/>
        <ProjectCard imgPath={p3} title="Modern Landing Page" description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt veritatis laudantium deleniti culpa minima, officiis quia architecto saepe fuga aspernatur modi."/>
        <ProjectCard imgPath={p4} title="Modern Landing Page" description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt veritatis laudantium deleniti culpa minima, officiis quia architecto saepe fuga aspernatur modi."/>
        </div>
    </section>
  )


}

export default ProjectSection