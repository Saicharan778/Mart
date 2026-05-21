import "./Home.css";
import { getImgData } from "./Home";
import { useEffect, useState } from "react";
import { getPhoneData } from "./Home";
import { getSection_4_Data } from "./Home";
import { getSection_5_Data } from "./Home";
function Home() {
  const [imgData, setImgData] = useState([]);
  const [phoneData, setPhoneData] = useState([]);
  const [section_4, setSection_4] = useState([]);
  const [section_5, setSection_5] = useState([]);

  useEffect(() => {
    getImgData(setImgData);
    getPhoneData(setPhoneData);
    getSection_4_Data(setSection_4);
    getSection_5_Data(setSection_5);
  }, []);
  return (
    <div>
      <section className="section_1">
        {imgData.map(function (item, index) {
          return (
            <div>
              <img src={item.img} />
              <p>{item.name}</p>
            </div>
          );
        })}
      </section>
      <section className="section_2"></section>
      <section className="section_3">
        <div id="title_1">
          <p>Best Deals on SmartPhones</p>
        </div>
        <div id="phones">
          {phoneData.map(function (phone) {
            return (
              <div>
                <img src={phone.img} alt="" />
                <p>{phone.name}</p>
                <h3>{phone.price}</h3>
              </div>
            );
          })}
        </div>
      </section>
      <section className="section_4">
        {section_4.map(function (s4) {
          return (
            <div>
              <img src={s4.img4} />
            </div>
          );
        })}
      </section>
      <section className="section_5">
        <div id="title_2">
          <p>Best Deals on SmartPhones</p>
        </div>
        <div id="appliances">
          {section_5.map(function (appilance) {
            return (
              <div>
                <img src={appilance.img} />
                <p>{appilance.name}</p>
                <h3>{appilance.price}</h3>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
export default Home;
