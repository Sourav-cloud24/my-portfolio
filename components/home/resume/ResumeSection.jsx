import Header from "@/components/general/Header";
import React from "react";
import ResumeCard from "./ResumeCard";
import { FaGraduationCap } from "react-icons/fa";

const ResumeSection = () => {
  return (
    <section
      id="resume"
      className="w-[90%] sm:w-[60%] mx-auto grid grid-cols-1 md:grid-cols-2 my-12"
    >
      <div>
        <Header title="Education"/>
        <div className="flex flex-col gap-3.5 items-center justify-center pt-3.5">
          <ResumeCard icon={<FaGraduationCap />} date="Aug 2017 - July 2021" title="Mechanical Engineer" description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi, ex Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident tenetur cupiditate quod."/>
          <ResumeCard icon={<FaGraduationCap />} title="Mechanical Engineer" description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi, ex Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident tenetur cupiditate quod."/>
          <ResumeCard icon={<FaGraduationCap />} date="Aug 2017 - July 2021" title="Mechanical Engineer" description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi, ex Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident tenetur cupiditate quod."/>
          <ResumeCard icon={<FaGraduationCap />} title="Mechanical Engineer" description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi, ex Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident tenetur cupiditate quod."/>
        </div>
      </div>
      <div>
        <Header title="Experience"/>
        <div className="flex flex-col gap-3.5 items-center justify-center pt-3.5">
          <ResumeCard icon={<FaGraduationCap />} title="Mechanical Engineer" description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi, ex Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident tenetur cupiditate quod."/>
          <ResumeCard icon={<FaGraduationCap />} title="Mechanical Engineer" description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi, ex Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident tenetur cupiditate quod."/>
          <ResumeCard icon={<FaGraduationCap />} title="Mechanical Engineer" description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi, ex Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident tenetur cupiditate quod."/>
          <ResumeCard icon={<FaGraduationCap />} title="Mechanical Engineer" description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi, ex Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident tenetur cupiditate quod."/>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
