import React, { useEffect, useState } from "react";
import "./gallary.css";
import axios from "axios";

const Gallary = (props) => {

  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      props.showLoader();
      await axios.get("http://localhost:4000/api/gallary/get")
        .then((respnse) => {
          setData(respnse.data.images);
        })
        .catch((err) => {
          console.log(err);
        }).finally(()=>{
          props.hideLoader();
        })
    };
    fetchData();
  }, []);

  
  return (
    <div className="gallary-home">
      {data.map((item, index) => {
        return (
          <div key={index} className="gallary-home-image-block">
            <img
              src={item.link}
              alt=""
              className="gallary-home-image"
            />
          </div>
        );
      })}
      
    </div>
  );
};

export default Gallary;
