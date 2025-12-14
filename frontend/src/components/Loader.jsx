import { useEffect, useState } from "react";

const Loader = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const handleLoad = () => {
      setLoaded(true);
    };

    window.addEventListener("load", handleLoad);

    return () => window.removeEventListener("load", handleLoad);
  }, []);

  return (
    <div
      id="loader"
      className={`fixed inset-0 z-[9999] pointer-events-none`}
    >
      <div
        className={`curtain ${loaded ? "curtain-hide" : ""}`}
      />
    </div>
  );
};

export default Loader;
