import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';

const TypedEffect = () => {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ['Front-end Developer', 'Freelancer'],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
      backDelay: 1500
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <div className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300">
      I'm a <span ref={el} className="text-blue-600 dark:text-blue-400" />
    </div>
  );
};

export default TypedEffect;