import React from 'react';
import style from './loader.module.css'



const Loader = () => {
  return (
    <div className={style.loaderOverlay}>
      <div className={style.spinner}></div>
    </div>
  );
};
export default Loader;