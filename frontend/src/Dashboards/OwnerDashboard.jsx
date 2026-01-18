import Navbar from '../components/Navbar'
import useShop from '../hooks/useShop';
import { GiForkKnifeSpoon } from "react-icons/gi";
import { useNavigate } from 'react-router-dom';

const OwnerDashboard = () => {

  const navigate = useNavigate();
  const {shop,loading,error} = useShop();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className='w-full min-h-screen'>
      <Navbar/>
      <div className=' w-[80%] mx-auto mt-10 h-[500px]  flex justify-center items-center'>
        {error ? 
        (
          <div className='flex  p-5 rounded-2xl shadow-2xl items-center flex-col justify-center gap-2'>
           <GiForkKnifeSpoon className='text-8xl bold text-orange-600' />
            <h1 className='text-3xl font-bold'>Add Your Restaurant</h1>
            <p className='text-zinc-400'>Join our food delivery website and reach thousands of hungry customer everyday</p>
            <button onClick={() => navigate("/create-shop")} className='bg-orange-600 py-2 px-4 rounded-2xl text-zinc-100 font-semibold hover:shadow-xl'>
              Get Started
            </button>
          </div>
        ):(
          <div className='text-center'>
            <h1 className='text-3xl font-bold mb-4'>My Shop Details</h1>
          </div>
        )
        }
      </div>
    </div>
  )
}

export default OwnerDashboard