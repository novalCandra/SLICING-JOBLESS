import Card from "./components/Card"
import { ConfigDataCard } from "./config/ConfigCard";
function App() {
  return (
    <>
      <div className="container px-10 py-5 mx-auto mt-36">
        <div className="flex flex-row sm:flex-col py-16 space-y-5 items-center">
          <h1 className="font-plusJakarta text-center text-3xl overflow-none font-bold tracking-tight">Get Connected to the Best Remote <br /> Jobs in Your Field</h1>
          <p className="text-center text-gray-400 font-plusJakarta">Discover a wide range of remote opportunities on our platform and <br /> take control of your career</p>
          {/* LAYOUT BUTTON */}
          <div className="flex md:flex-row sm:flex-col justify-center mt-10">
            <button className="bg-[#001AFF] text-white font-plusJakarta px-10 py-5 rounded-full shadow-blue-400 cursor-pointer font-bold">Explore Remote Jobs</button>
            <button className="text-[#001AFF] bg-transparent font-plusJakarta px-10 py-5 rounded-2xl cursor-pointer underline">How it works?</button>
          </div>
          {/* END LAYOUT BUTTON */}
        </div>


        {/* CONTENT */}
        <h2 className="text-lg font-bold font-plusJakarta ml-32">Featured Jobs</h2>
        <div className="flex md:flex-row sm:flex-col w-full mt-8 space-x-10 justify-center">
          {ConfigDataCard.map((item, index) => (
            <Card key={index} title={item.title} category={item.category} description={item.description} image_url={item.image_url} spanText={item.spanText} textContent={item.textContent} style={item.style} styleHeading={item.styleHeading} styleText={item.styleText} />
          ))}
        </div>
        {/* END CONTENT */}
      </div>
    </>
  )
}

export default App
