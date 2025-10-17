import './App.css'
import GambarOrang from './assets/people.png'
import RectOrange from './assets/rectangle-orange.png'
import RectGrey from './assets/rectangle-grey.png'
import ButtonIreng from './assets/button-3.png'
import Profile1 from './assets/profile/people.jpg'
import Profile2 from './assets/profile/people2.webp'
import Profile3 from './assets/profile/people3.jpg'

function App() {
  return (
    <div style={{ backgroundColor: '#F1F1F2' }} className='flex flex-col'>

      {/* Navbar */}
      <nav className='flex items-center justify-between px-6 sm:px-10 md:px-16 lg:px-20 py-8 border-b border-gray-300'>
        <h2 className='text-2xl font-thin text-gray-800' style={{ fontFamily: 'Arial' }}>
          Trulance.
        </h2>

        <ul className='flex space-x-8' style={{ fontFamily: "sans-serif" }}>
          <li className='text-black-600 hover:text-blue-900 cursor-pointer'>Explore</li>
          <li className='text-black-600 hover:text-blue-900 cursor-pointer'>Become a Seller</li>
          <li className='text-black-600 hover:text-blue-900 cursor-pointer'>Support</li>
        </ul>

        <div className='flex items-center gap-6'>
          <span className='text-black-600 hover:text-blue-900 cursor-pointer'>Sign In</span>
          <button className='border-1 border-black text-gray-800 rounded-[50px] w-[84px] h-[36px] flex items-center justify-center' style={{ background: '#F1F1F2' }}>
            Join
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className='flex flex-1 w-full h-full px-20 pt-10 pb-20 gap-8'>

        {/* Section 1 - Left Content */}
        <div className='flex flex-col w-full'>
          {/* Title */}
          <div className='text-6xl pb-10 font-thin uppercase'>
            <h2>Find The Right</h2>
            <h2>Free Lance Service,</h2>
            <div className='flex items-center gap-4'>
              <div className='flex items-center' style={{ height: 47 }}>
                <img src={Profile1} alt="Profile 1" className='w-[46px] h-[47px] rounded-full object-cover relative z-30 shadow-xl/30' />
                <img src={Profile2} alt="Profile 2" className='w-[46px] h-[47px] rounded-full object-cover -ml-4 relative z-20 shadow-xl/30' />
                <img src={Profile3} alt="Profile 3" className='w-[46px] h-[47px] rounded-full object-cover -ml-4 relative z-10 shadow-xl/30' />
              </div>
              <h2 className='font-normal'>Right AWAW</h2>
            </div>
          </div>

          {/* Divider */}
          <hr className='opacity-35 w-full max-w-[460px]' />

          {/* Mission */}
          <div className='flex pt-10 gap-20'>
            <p className='text-[21px] font-medium whitespace-nowrap' style={{ fontFamily: 'Arial' }}>
              MISSION
            </p>
            <p className='text-[16px]'>
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>

          {/* Stats Cards */}
          <div className='flex pt-10 gap-5'>
            {/* Services Card */}
            <div className='relative h-[239px]'>
              <img src={RectOrange} className='h-full w-auto' alt="Rectangle Orange" />
              <div className='absolute inset-0 flex flex-col justify-end pl-6 pb-10'>
                <p className='text-[43px] leading-none'>1500+</p>
                <p className='text-[29px] font-light'>Services</p>
              </div>
            </div>

            {/* Support Card */}
            <div className='relative h-[239px]'>
              <img src={RectGrey} className='h-full w-auto' alt="Rectangle Grey" />
              <div className='absolute inset-0 flex flex-col justify-end pl-6 pb-10'>
                <p className='text-[43px] leading-none'>24/7</p>
                <p className='text-[29px] font-light'>Support</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2 - Right Image */}
        <div className='flex flex-col items-center justify-start w-full'>
          <img src={GambarOrang} alt="People" className='h-[450px] w-auto' />

          <div className='flex gap-8 pb-3'>
            <div className='text-left uppercase'>
              <p className='text-[43px] leading-none'>100k+</p>
              <p className='text-[29px] font-light'>Freelances</p>
            </div>

            <div className='text-left uppercase'>
              <p className='text-[43px] leading-none'>50K+</p>
              <p className='text-[29px] font-light'>4.7 Star Review</p>
            </div>
          </div>

          <img src={ButtonIreng} alt="Button Ireng" style={{ height: 61, width: 410 }} />
        </div>
      </div>
    </div>
  )
}

export default App
