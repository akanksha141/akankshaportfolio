import React from 'react'
import { useState } from 'react';
import {cn} from '@/lib/utils';


const skills =[
    
    {name:"HTML/CSS", Level:95, category:"frontend"},
     {name:"JavaScript", Level:90, category:"frontend"},
     {name:"React", Level:90, category:"frontend"},
    {name:"Tailwind CSS", Level:90, category:"frontend"},

     {name:"MongoDB", Level:70, category:"backend"},
     {name:"Node.js", Level:70, category:"backend"},
    

     {name:"Machine Learning" , Level:95,category:""},
     {name:"C++", Level:95, category:"Language"},
    {name:"C", Level:90, category:"Language"},
    {name:"Python", Level:70, category:"Language"},
      {name:"SQL", Level:85, category:"Language"},



    {name:"Git/GitHub", Level:90, category:"tools"},
    {name:"VS Code", Level:95, category:"tools"},





];


 const categories = ["all", "frontend","backend","Language","tools"]
const SkillsSection = () => {

    const [activeCategory, setActiveCategory] = useState("all");
    const filteredSkills = skills.filter(
        (skill) => activeCategory === "all" || skill.category === activeCategory
    );
  return (
    <section
    id="skills"
    className='py-24 px-4 relative bg-secondary/30'
    >
        <div className='container mx-auto max-w-5xl'>
            <h2 className='text-3xl md:text-4xl font-bold mb-12 text-center'>My
                <span className='text-primary'>Skills</span>
            </h2>

            <div className='flex flex-wrap justify-center gap-4 mb-12'>
              {categories.map((category,key) =>(
                <button key={key}
                onClick={() => setActiveCategory(category)}
                 className={cn('px-5 py-2 rounded-full transition-colors duration-300 capitalize',
                    activeCategory === category ? "bg-primary text-primary-foreground": "bg-secondary/70 text-forefround hover:bd-secondary"
                 )}>
                    {category}
                </button>
              ))}
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                {filteredSkills.map ((skill, key) =>(
                    <div
                     key ={key} 
                     className='bg-card p-6 rounded-lg  shadow card-hover'>
                        <div className='text-left mb-4'>
                            <h3 className='font-semibold'>{skill.name}</h3>
                        </div>

                        <div className='w-full bg-secondary/50 h-2 rounded-full overflow-hidden'>
                        <div className='bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]'
                         style={{width: skill.Level + "%"}}
                        />
                        </div>
                        <div>
                            <span className='text-sm text-muted-foreground'>
                                {skill.Level}%</span>

                        
                        </div>



                    </div>
                ))}
            </div>

        </div>
    </section>
  )
}

export default SkillsSection