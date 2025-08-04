import team_pic from "../assets/team_pic.jpg";
import Team from "./Team.jsx";
import TeamDetails from "../assets/TeamDetails.json";
function About() {
  return (
    <>
      <div className="relative flex flex-col flex-grow flex-wrap p-4 bg-gray-100">
        <img
          src={team_pic}
          alt="Our Team"
          className="w-full h-96 object-cover m-2"
        />
        {/* Overlay headings on top of the image */}
        <div className="absolute top-2 left-0 flex flex-row justify-between items-center w-full h-80 p-4">
          <h1 className="m-4 text-white text-left p-16 w-1/2 text-4xl bg-gradient-to-b from-slate-600/80 to-slate-100/80">
            A Team of experienced Supply Chain Professionals and Problem Solvers
          </h1>
          <h1 className="m-4 text-white text-right p-6 w-1/2 text-3xl bg-gradient-to-b from-slate-600/80 to-slate-100/80">
            At One Forecast, we’re more than consultants—we’re industry
            specialists, data scientists, and software engineers with a passion
            for optimising supply chain operations. Our team brings years of
            experience across logistics, inventory management, planning and
            operations.
          </h1>
        </div>
        <div className="grid grid-cols-3 gap-4 p-4 m-4 items-center justify-between">
          {TeamDetails.map((detail, index) => (
            <Team key={index} detail={detail}/>
          ))}
        </div>
      </div>
    </>
  );
}

export default About;