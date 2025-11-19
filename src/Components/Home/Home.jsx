import React from "react";
import "./Home.css";

const Home = () => {
  const location = [
    { type: "location", location: "Kathmandu" },
    { type: "location", location: "Pokhara" },
    { type: "location", location: "Butwal" },
    { type: "location", location: "Kaski" },
  ];
  const budget = [
    { type: "budget", budget: "0 - 5000" },
    { type: "budget", budget: "5000 - 10000" },
    { type: "budget", budget: "10000 - 15000" },
    { type: "budget", budget: "15000 - 20000" },
    { type: "budget", budget: "20000 - 30000" },
  ];
  const roomType = [
    { type: "Room Type", roomType: "single" },
    { type: "Room Type", roomType: "double" },
    { type: "Room Type", roomType: "1bhk" },
    { type: "Room Type", roomType: "2bhk" },
  ];
  const occupancy = [
    { type: "Occupancy", occupancy: "Single" },
    { type: "Occupancy", occupancy: "Family" },
  ];
  return (
    <div className="home flex items-center justify-center w-[100vw] bg-green-100 h-[90vh]">
      <div className="home__container flex w-full items-center justify-around max-w-[2480px]">
        <div className="home__left w-[50%] flex flex-col items-center justify-center gap-5">
          <p className="home__title text-[100px] capitalize font-[800] max-w-[80%] leading-[100px] ">
            find your perfect room in kathmandu
          </p>
          <p className="home__subtitle max-w-[80%] font-[500] text-[30px]">
            Long-term rentals tailored to your needs. Explore, compare, and
            settle in with ease
          </p>
        </div>
        <div className="home__right w-[50%] flex items-center justify-center">
          <form
            action="/"
            className="form bg-white flex flex-col p-[50px] rounded-3xl w-[70%] gap-[20px] "
          >
            <label
              htmlFor="username"
              className="location__lable text-2xl font-[500] capitalize"
            >
              search for Rooms
            </label>
            <input
              type="text"
              placeholder="Search by area or landmark.."
              className="searchBox border border-black h-[40px] rounded-[10px] pl-[10px]  "
            />
            <div className="locationBudget__container flex w-full gap-x-[20px]">
              <div className="form__location w-[50%] ">
                <label htmlFor="Location">Location</label>
                <select name="location" id="location">
                  {location.map((item, index) => (
                    <option key={index} value={item.location}>
                      {item.location}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form__budgetRange w-[50%]">
                <label htmlFor="Budget Range">Budget Range</label>
                <select name="Budget Range" id="Budget Range">
                  {budget.map((item, index) => (
                    <option key={index} value={item.budget}>
                      {item.budget}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="roomOccupancy__container flex w-full gap-x-[20px] ">
              <div className="form__roomType w-[50%]">
                <label htmlFor="Room Type">Room Type</label>
                <select name="Room Type" id="Room Type">
                  {roomType.map((item, index) => (
                    <option key={index} value={item.roomType}>
                      {item.roomType}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form__occupancy w-[50%]">
                <label htmlFor="occupancy">Occupancy</label>
                <select name="occupancy" id="occupancy">
                  {occupancy.map((item, index) => (
                    <option key={index} value={item.occupancy}>
                      {item.occupancy}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button className="form__searchRoom h-[45px] w-full flex items-center justify-center bg-blue-500 text-[18px] font-[500] rounded-[10px] text-white">
              Search Rooms
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Home;
