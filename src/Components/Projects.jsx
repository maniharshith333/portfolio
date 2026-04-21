function Project(){

    return(

        <>
        <div className='text-center mt-12'>
          <h1 className='text-3xl md:text-4xl lg:text-5xl font-semibold text-white'>Projects</h1>
        </div>
      
        <div className='h-auto max-w-full mt-8 flex flex-col md:flex-row items-center p-4 space-y-4 md:space-y-0 md:space-x-6 lg:space-x-8 shadow-lg rounded-lg'>
          <a href='https://cine-scopee.netlify.app/' target='_blank' rel='noopener noreferrer' className='h-24 w-24 md:h-36 md:w-36 lg:h-48 lg:w-48 flex-shrink-0 transition-transform duration-300 hover:scale-105'>
            <img src='CINESCOPE.png' alt='Cinescope Logo' className='h-full w-full object-cover rounded-lg shadow-md hover:ease-out' />
          </a>
          <div className='flex-1'>
            <p className='text-white text-lg md:text-xl lg:text-2xl leading-relaxed'>
              CINESCOPE is a web application designed to assist users in exploring and discovering movies. The homepage features a search bar, encouraging users to start their cinematic journey. The tagline suggests that the platform serves as a companion in cinematic discovery. However, the website does not provide additional information about its features or content beyond the search functionality.
            </p>
            <div className='mt-4'>
              <p className='text-xl font-semibold text-white'>TechStack Used</p>
              <div className='flex flex-wrap gap-2 mt-2'>
                <span className='px-3 py-1 bg-black text-white rounded-full text-sm font-medium border border-white shadow-lg'>HTML</span>
                <span className='px-3 py-1 bg-black text-white rounded-full text-sm font-medium border border-white shadow-lg'>CSS</span>
                <span className='px-3 py-1 bg-black text-white rounded-full text-sm font-medium border border-white shadow-lg'>JavaScript</span>
              </div>
            </div>
          </div>
        </div>
      </>

      
    )

}
export default Project