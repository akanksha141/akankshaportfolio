import { ArrowRight, ExternalLink } from 'lucide-react'
import React from 'react'

const projects =[

    {
        id:1,
        title:"K72YT Website",
        description:"Animated React website with modern UI.",
        image:"/projects/Project1.png",
        tags:["React","TailwindCSS"],
        demoUrl:"https://akanksha141.github.io/k72_Y/",
        
    },
     {
        id:2,
        title:"Amazon Clone",
        description:"E-commerce website using HTML, CSS, JavaScript.",
        image:"/projects/Project3.png",
        tags:["React","TailwindCSS"],
        demoUrl:"https://akanksha141.github.io/amazonclone_website.io/",
        
    },
    {
        id:3,
        title:"3DView Website",
        description:" Interactive 3D visualization application.",
        image:"/projects/Project2.png",
        tags:["React","TailwindCSS"],
        demoUrl:"https://akanksha141.github.io/3D_View/",
        
    },
     {      
       id:4,
        title:"Fingerprint Spoof Detection",
        description:" Real-time ML-based system using computer vision for fake fingerprint detection.",
        image:"/projects/Project4.jpg",
        tags:["CNN","EfficentNET"],
        demoUrl:"#"
        
    }


]

const ProjectsSection = () => {
  return (
    <section id="projects" className='py-24 px-4 relative'>
        <div  className='container mx-auto max-w-5xl'>
            <h2 className='text-3xl md:text-4xl font-bold mb-4 text-center'>Featured<span className='text-primary'>Projects</span></h2>
            <p className='text-center text-muted-muted-foreground mb-12 max-w-2xl mx-auto'>
                Here are some of my projects. Each project was carefully crafted with altertion to
                 detail,performance,and user experience.
            </p>

            <div className='grid grid-cols-1 md-grid-cols-2 lg:grid-cols-3 gap-8'>
                {projects.map((project,key) =>(
                    <div key={key} 
                    className='group-bg-card rounded-lg overflow-hidden shadow-xs card-hover'>
                       
                       <div className='h-48 overflow-hidden'>
                        <img src={project.image}  alt={project.title} className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'/>
                         
                        </div>
                        <div className='p-6'>
                            <div className='flex flex-wrap gap-2 mb-4'>
                                {project.tags.map((tag) =>(
                                    <span className='px=2 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground'>{tag}</span>
                                ))}
                            </div>
                            </div>
                          <h3 className='text-xl font-semibold mb-1'>
                            {project.title}</h3>
                          <p className='text-muted-foreground text-sm mb-4'>
                            {project.description}
                          </p>
                          <div className='flex justify-between items-center'>
                            <div className='flex space-x-3'>
                                <a href={project.demoUrl} className='text-foreground/80 hover:text-primary transition-colors duration-300'>
                                <ExternalLink size={20}/>
                                </a>
                                </div>

                            </div>
                        </div>
                ))}
            </div>

            <div className='text-center mt-12'>
                <a className='cosmic-button w-fit flex items-center mx-auto gap-2'
                href='https://github.com/akanksha141'>
                    Check My GitHub<ArrowRight size={16}/>
                </a>
            </div>
            
        </div>

    </section>
  )
}

export default ProjectsSection