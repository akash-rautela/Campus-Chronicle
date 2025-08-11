import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from 'yup';
import { useForm } from "react-hook-form";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import MyNavbar from "../landingPage/Navbar";

const schema = yup.object().shape({
    email: yup.string().required().email(),
    password: yup.string().required().min(8).max(16)
});

const Login = () =>{
    const navigate = useNavigate();

    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver: yupResolver(schema)
    });

    const handleLogin = async(data) =>{
        const response = await axios.post('http://localhost:9000/api/login', data);
        console.log(response?.data?.code);
        if(response?.data?.code == 200){
            Swal.fire({
                title: 'Login',
                text: response?.data?.message,
                icon: "success"
            });
            localStorage.setItem("userInfo",JSON.stringify(response?.data?.data));
            if(response?.data?.data?.userType == "user"){
                navigate("/user-all-list");
            }else if(response?.data?.data?.userType == 'admin'){
                navigate("/admin-newslist");
            }
        }else{
            Swal.fire({
                title: 'Login',
                text: response?.data?.message,
                icon: "error"
            });
        }

    }

    const styles = {
        basicStyle: {
            minHeight: '400px',
            background: '#f0f2fa',
            padding: '100px 30px'
        },
        basicStyleRow: {
            minHeight: '200px',
            background: '#f0f2fa',
            padding: '20px',
            boxSizing: 'borderBox'
        },
        column: {
            background: '#ffffff',
            padding: '40px',
            borderRadius:"5px"
        },
        input: {
            padding: '4px 5px',
            boxSizing: 'borderBox',
            fontSize: '12px',
            border: '1px solid gray',
            borderRadius: '5px',
            width: '100%'
        },
        inputlabel: {
            fontSize: '12px'
        },
        btn:{
            background: 'var(--primaryBg)',
            color: 'white',
            borderRadius: '5px',
            padding: '5px',
            boxSizing:'borderBox',
            fontSize: "12px"
        }
        
    }
    return(<>
    <MyNavbar/>
        <div className="container-fluid " style={styles.basicStyle}>
            <div className="row" style={styles.basicStyleRow}>
                <div className="col-sm-12 col-md-4 mx-auto shadow-lg" style={styles.column}>
                    <div className="h3 text-center"><span style={{color: 'var(--primaryBg)', fontWeight: 'bold'}}>Login</span></div>
                    <form onSubmit={handleSubmit((d) => handleLogin(d))}>
                        <div className="row mt-3">
                            <div className="col-2" style={styles.inputlabel} >E-mail:</div><br />
                            <div className="col-10 mb-3"> 
                                <input {...register('email')} type="text" placeholder="enter your email" style={styles.input} />
                                {errors.email && <p className="text-danger">{errors.email?.message}</p>}
                            </div>
                            
                        </div>
                        <div className="row mb-3">
                            <div className="col-2" style={styles.inputlabel} >Password:</div><br />
                            <div className="col-10"> <input {...register('password')} type="password" placeholder="enter your password" style={styles.input}  /></div>
                         </div>
                         <div className="row mt-4">
                            <div className="col-md-12 col-sm-12 mx-auto text-center">
                                <input className="w-100" type="submit" value="Login" style={styles.btn}/>
                            </div>
                         </div>
                    </form>
                </div>
            </div>
        </div>
    </>)
}

export default Login;