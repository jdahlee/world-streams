"use client";

export default function StreamIFrame({ videoId }) {
  const fetchAsync = async () => {
    let res = await fetch("\\api\\links\\john");
    let body = await res.json();
    console.log("body", body);
  };

  return (
    <div className="flex h-full w-full p-6 bg-black">
      <iframe
        id="ytplayer"
        type="text/html"
        src={`https://www.youtube.com/embed/ahSMyLJcp48?autoplay=1`}
        width="640"
        height="360"
        frameborder="0"
      ></iframe>

      <button
        className="h-10 w-20 cursor-pointer text-white"
        onClick={fetchAsync}
      >
        Click me
      </button>
    </div>
  );
}
