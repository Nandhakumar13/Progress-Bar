import { useState,useEffect } from "react"; 

const ProgressBar = ({ value }) => {

const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(value);
  }, [value]);


  return (
    <div className="outer">
      <div
        className="inner"
        style={{
          color: progress < 5 ? "aqua" : "#000",
          transform: `translateX(${(progress - 100) * 2.3}px)`,
        }}
      >
        {progress}%
      </div>
    </div>
  );
};

export default ProgressBar;
