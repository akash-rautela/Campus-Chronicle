import Navbar from "./Navbar";
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaImage } from "react-icons/fa";

const ImageGallery = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const response = await axios.get("http://localhost:9000/api/top-city");
    if (response?.data?.code == 200) {
      setData(response?.data?.data);
    }
  };
  const styles = {
    basicStyles: {
      // background: "white",
      minHeight: "150px",
      // boxShadow: "0px -50px 100px rgba(0, 0, 0, 0.27) inset",
      padding: "30px 130px",
    },
    rowStyle: {
      minHeight: "80px",
    },
    images: {
      height: "130px",
      width: "100%",
    },
    card: {
      border: "1px solid gray",
      borderRadius: "0px 0px 5px 5px",
      textAlign: "center",
      background: "white",
    },
    cardTitleStyle: {
      height: "50px",
      boxSizing: "borderBox",
      paddingTop: "5px",
      color: "black",
    },
    cardOnHover: {
      transform: "scale(1.2)",
    },
  };

  return (
    <>
      {location.pathname !== "/" && <Navbar />}
      <div className="container-fluid text-center" style={styles.basicStyles}>
        <div className="mt-3 h3 fs-3">
          Image{" "}
          <span style={{ color: "var(--primaryBg)", fontWeight: "bold" }}>
            Gallery <FaImage />{" "}
          </span>
        </div>
        <div
          className="row  d-flex justify-content-center"
          style={styles.rowStyle}
        >
          {data.map((item) => {
            return (
              <>
                <div
                  onClick={() => {
                    localStorage.setItem("newsDetails", JSON.stringify(item));
                    navigate("/news-details");
                  }}
                  className="col-sm-2  mb-3"
                >
                  <div className="galleryCard" style={styles.card}>
                    <div>
                      <img
                        style={styles.images}
                        src={item.url}
                        alt="path not found"
                      />
                    </div>
                  </div>
                </div>
              </>
            );
          })}
        </div>
        {data?.length == 0 && <h3 className="text-center">No Record Found</h3>}
      </div>
    </>
  );
};

export default ImageGallery;
