import heroImg from "../assets/Hero-img.png";

function Hero(){
    return(
        <section className="flex justify-center m-8">
            
            <div>
                <span className="bg-yellow-200 rounded text-sm">AI-powered Ingredient Analysis</span>
                        <h2 className="text-4xl font-bold">
            Purity, Verified
            </h2>

            <h3 className="text-3xl font-semibold text-gray-600 mt-2">
            We decode the Chemical Jargon on your everyday product <br></br>
            so you can shop with absolute confidence.
            </h3>
            </div>
            <div>
               <img src={heroImg} alt="Hero" className="w-96" />
            </div>
        </section>
    )
}
export default Hero;


