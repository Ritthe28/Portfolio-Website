import React from 'react';
import Cognifyz from "../../assets/Cognifyz.png";
import codesoft from "../../assets/Codesoft.png";

const WorkedWith = () => {
  return (
    <div className='w-full bg-slate-600 flex items-center justify-between px-4 py-2'>
      {/* Heading */}
      <h2 className='text-white underline text-xl'>Worked With</h2>

      {/* Logos */}
      <div className='flex gap-4'>
        <img
          src={Cognifyz}
          className='h-[60px] rounded-xl object-contain bg-white p-1'
          alt="Cognifyz"
        />
        <img
          src={codesoft}
          className='h-[60px] rounded-xl object-contain bg-white p-1'
          alt="Codesoft"
        />
      </div>
    </div>
  );
};

export default WorkedWith;
