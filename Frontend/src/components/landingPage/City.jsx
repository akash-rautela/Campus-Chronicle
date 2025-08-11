import React, { useState, useEffect } from 'react'
import Navbar from './Navbar';
import { FaCity } from "react-icons/fa";
import { useLocation ,useNavigate} from 'react-router-dom';
import axios from 'axios';
const City = () =>{
    const location = useLocation()
  const navigate=useNavigate()
  const [data, setData] = useState([])
  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const response = await axios.get('http://localhost:9000/api/top-city');
    if (response?.data?.code == 200) {
      setData(response?.data?.data)
    }
  }
    const styles = {
        basicStyles: { 
            minHeight: '250px',
            padding: '30px 130px'
        },
        rowStyle: { 
            minHeight: '80px'
        },
        images: {
            height: '130px',
            width: '100%'
        },
        card: {
            // border: '1px solid gray',
            borderRadius: '0px 0px 5px 5px',
            textAlign: 'center',
        },
        cardTitleStyle: {
            height: '50px',
            boxSizing:'borderBox',
            paddingTop: "5px",
            fontWeight: 'bold',
            color: 'var(--primaryBg)'
        }
    };

    return(<>
    {location.pathname!=='/' && <Navbar/>} 
        <div className="container-fluid text-center" style={styles.basicStyles}>
            <div className="mt-3 h3 fs-3">Top <span style={{color: 'var(--primaryBg)', fontWeight:'bold'}}>Cities <FaCity/> </span></div>
            <div className="row  d-flex justify-content-center" style={styles.rowStyle}>
                {
                    data.map((item)=>{
                        return(<>
                            <div onClick={() => {
                                    localStorage.setItem("newsDetails", JSON.stringify(item));
                                    navigate("/news-details");
                                }} className="newsCategoryCard col-md-2 col-sm-10 my-3 mx-2 shadow-lg">
                                    <div style={styles.card}  >
                                        <div>
                                            <img style={styles.images} src={item.url} alt="" />
                                        </div>
                                        <div style={styles.cardTitleStyle}>{item.city}</div>
                                    </div>
                            </div>
                        </>)
                    })
                }
            </div>
            { data?.length==0 && <h3 className='text-center'>No Record Found</h3>} 
        </div>
    </>)
}

export default City
