import React, {  useState } from 'react';

import img1 from '../assets/icon-ratings.png'
import img2 from '../assets/icon-downloads.png'
import { toast } from 'react-toastify';
import { loadInstallation } from '../utilities/localStorage';
import LoadingSpin from '../Components/LoadingSpin';

const Installation = () => {
           
           const [installation, setInstallation] = useState(() => loadInstallation())
           const [sortOrder, setSortOrder] = useState('none');
          
//  useEffect(() => {
//             const saveList = JSON.parse(localStorage.getItem('installation'))
//             if(saveList) setInstallation(saveList)

//             }, [])
            const handleUninstall = (id) => {
                const updatedList = installation.filter((item) => item.id !== id);
                setInstallation(updatedList)
                localStorage.setItem('installation', JSON.stringify(updatedList));
                toast.warning('App Uninstalled successfully!');
              <LoadingSpin/>
            };

            const sortedItem = (() =>{
                if(sortOrder === 'download-asc'){
                    return [...installation].sort((a, b) => a.downloads -b.downloads)
                }
                else if (sortOrder === 'download-desc'){
                    return[...installation].sort((a, b) => b.downloads - a.downloads)

                }else{
                  return  installation
                }
            })()

    return (
        <div className=' space-y-3 '> 
          <div className=' flex justify-between'>
              <h2>Installed app : {sortedItem.length} </h2>

           <label className='form-control w-full max-w-xs'>
             <select className='select select-bordered' value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
                <option value='none'>Sort by downloads</option>
                <option value='download-asc'>Low to high </option>
                <option value='download-desc'>High to low</option>
               
            </select>
           </label>



          </div>


          <div className=' space-y-4'>
            {
                sortedItem.map((p, i) => (
                    
          <div key={i} className="card card-side bg-base-100 shadow-sm items-center">
  <figure className='mx-5'>
    <img className=' w-[80px] h-[80px]'
      src={p.image}
      alt="Movie" />
  </figure>
  <div className="card-body ml-6 flex flex-row justify-between items-center w-full ">
   <div className=' mt-0'>
     <h2 className="card-title mb-2">{p.title}</h2>
    <div className='flex gap-8'>
        <div className='flex gap-1'>
            <img className=' w-[20px]' src={img2} alt="" />
            <p>{p.downloads}</p>
        </div>
        <div className='flex gap-1'>
            <img className=' w-[20px]' src={img1} alt="" />
            <p>{p.ratingAvg}</p>
        </div>
        <div>
            <p>{p.size} <span>MB</span></p>
        </div>
    </div>
    
   </div>
    <div className="card-actions justify-end ">
      <button onClick={() => handleUninstall(p.id)} className="btn btn-accent">Uninstallation</button>
    </div>
  </div>
            </div>
                ))
            }
          </div>
          
        </div>


       
    );
};

export default Installation;