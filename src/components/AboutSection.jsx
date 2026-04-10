import React from 'react'
import {Code, User, Briefcase} from 'lucide-react'

const AboutSection = () => {
  return (
  <section id="about "  className='py-24 px-4 relative'>
    <div className='container mx-auto max-w-5xl'>
      <h2 className='text-3xl md:text-4xl font-bold  mb-12 text-center'>
        About <span className='text-primary'>Me </span>
      </h2>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
        <div className='space-y-6'>
          <h3>Passionate Web Developer & Tech Creator</h3>

          <p className='text-muted-foreground'>
             Hello, my name is Akanksha, and I am a passionate Full Stack Developer and
               a current M.Tech student with a strong foundation in modern web technologies. 
               I have a deep interest in building scalable, user-friendly, and performance-driven
               web applications that solve real-world problems.
          </p>
          <p className='text-muted-foreground'> 
             My primary expertise lies in React.js, where I have hands-on experience 
            in developing responsive and interactive user interfaces using modern React concepts such as components,
             hooks, state management, and reusable UI structures. I focus on writing clean,
             maintainable, and optimized code while following best practices in frontend development. 
              Along with React, I am comfortable working with HTML, CSS, JavaScript, and modern styling approaches
            to create visually appealing applications.</p>

          <div className='flex flex-col sm:flex-row gap-4 pt-4 justify-center'>
            <a href='#contact' className='cosmic-button'  >

              {" "}
              Get In Touch
            
            </a >

            <a href='' className='px-6 py-2 rounded-full border-primary text-primary hover:bg-primary/10 transition-colors duration-300'>
              {""}
              Download CV

            </a>

          </div>

        </div>
      

        

        <div className='grid grid-cols-1 gap-6'>
          <div className='gradient-border p-6 card-hover'>
            <div className='flex items-start gap-4'>
              <div className='p-3 rounded-full bg-primary/10'>
              <Code  className='h-6 w-6 text-primary' />

              </div >
              <div className='text-left'>
                <h4 className='font-semibold text-lg'>Web Development</h4>
                <p className='text-muted-foreground'> Creating Responsive website and web applications 
                  with modern frameworks.</p>

              </div>

            </div>
          </div>
          <div className='gradient-border p-6 card-hover'>
             <div className='flex items-start gap-4'>
              <div className='p-3 rounded-full bg-primary/10'>
              <User  className='h-6 w-6 text-primary' />

              </div>
               <div className='text-left'>
                <h4 className='font-semibold text-lg'>UI/UX Design</h4>
                <p className='text-muted-foreground'> Designing intuitive user interfaces and seamless
                   user experience.</p>

              </div>

            </div>
          </div>
          <div className='gradient-border p-6 card-hover'>
             <div className='flex items-start gap-4'>
              <div className='p-3 rounded-full bg-primary/10'>
              <Briefcase className='h-6 w-6 text-primary' />

              </div>
               <div className='text-left'>
                <h4 className='font-semibold text-lg'>Project Management</h4>
                <p className='text-muted-foreground'>Leading project from conception to completion with agile
                  methodologies.
                </p>

              </div>

            </div>
          </div>

        </div>

      </div>

    </div>

  </section>
  )
}

export default AboutSection